import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { parseJson } from '@/lib/request';
import { createAuthToken, hashPassword } from '@/lib/auth';
import { RegisterSchema } from '@/validators';
import { getRequestKey, isRateLimited } from '@/lib/rateLimiter';

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || request.headers.get('host') || 'unknown';
    if (isRateLimited(getRequestKey('register', ip))) {
      return NextResponse.json({ message: 'Too many requests' }, { status: 429 });
    }

    const body = await parseJson(request);

    // Validate input
    const validatedData = RegisterSchema.parse(body);

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email: validatedData.email },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: 'Email already registered' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(validatedData.password);

    // Create user
    const user = await db.user.create({
      data: {
        email: validatedData.email,
        name: validatedData.name,
        password: hashedPassword,
        role: validatedData.role,
        isActive: true,
      },
    });

    if (validatedData.role === 'SCHOOL_ADMIN') {
      await db.admin.create({
        data: {
          userId: user.id,
        },
      });
    }

    const token = createAuthToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const response = NextResponse.json(
      {
        success: true,
        message: 'User registered successfully',
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
      { status: 201 }
    );

    response.cookies.set('authToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
      sameSite: 'lax',
    });

    return response;
  } catch (error) {
    console.error('Registration error:', error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { message: 'Invalid JSON payload. Please send a valid JSON body.' },
        { status: 400 }
      );
    }

    // Handle Zod validation errors
    if (error instanceof z.ZodError) {
      const fieldErrors = error.errors.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      }));
      return NextResponse.json(
        {
          message: 'Validation failed',
          errors: fieldErrors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
