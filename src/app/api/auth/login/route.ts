import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { parseJson } from '@/lib/request';
import { comparePassword, createAuthToken } from '@/lib/auth';
import { LoginSchema } from '@/validators';
import { getRequestKey, isRateLimited } from '@/lib/rateLimiter';
import { ensureDemoData } from '@/lib/seed-demo';

const COOKIE_NAME = 'authToken';

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || request.headers.get('host') || 'unknown';
    if (isRateLimited(getRequestKey('login', ip))) {
      return NextResponse.json({ message: 'Too many requests' }, { status: 429 });
    }

    const body = await parseJson(request);
    console.log('Login request body received', body);
    
    // Validate input
    const validatedData = LoginSchema.parse(body);
    console.log('Login validated data', { email: validatedData.email });

    // Find user by email
    let user = await db.user.findUnique({
      where: { email: validatedData.email },
    });
    console.log('Login lookup result', user ? { id: user.id, email: user.email, isActive: user.isActive, role: user.role } : null);

    if (!user || !user.isActive) {
      console.log('Login user missing or inactive, attempting demo seeding');
      await ensureDemoData();
      user = await db.user.findUnique({
        where: { email: validatedData.email },
      });
      console.log('Login lookup after seeding', user ? { id: user.id, email: user.email, isActive: user.isActive, role: user.role } : null);
    }

    if (!user || !user.isActive) {
      return NextResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Compare password
    const isPasswordValid = await comparePassword(validatedData.password, user.password);
    console.log('Login password validation result', isPasswordValid);
    if (!isPasswordValid) {
      return NextResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const token = createAuthToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const res = NextResponse.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
      },
    });

    // Set secure HttpOnly cookie for browser clients
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
      sameSite: 'lax',
    });

    return res;
  } catch (error) {
    console.error('Login error:', error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { message: 'Invalid JSON payload. Please send a valid JSON body.' },
        { status: 400 }
      );
    }

    if (process.env.NODE_ENV !== 'production') {
      return NextResponse.json(
        { message: error instanceof Error ? error.message : 'Internal server error' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
