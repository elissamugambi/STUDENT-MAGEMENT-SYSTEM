import { NextRequest, NextResponse } from 'next/server';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { z } from 'zod';
import { db } from '@/lib/db';
import { TeacherSchema } from '@/validators';
import { getUserFromRequest } from '@/lib/requireAuth';
import { hashPassword } from '@/lib/auth';
import { randomBytes } from 'crypto';
import { errorResponse, successResponse, zodErrorResponse } from '@/lib/api-response';

// GET all teachers
export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return errorResponse('Unauthorized', 401);
    }

    if (user.role !== 'SCHOOL_ADMIN' && user.role !== 'SUPER_ADMIN' && user.role !== 'TEACHER') {
      return errorResponse('Forbidden', 403);
    }

    const teachers = await db.teacher.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
      },
    });

    return successResponse(teachers);
  } catch (error) {
    console.error('Get teachers error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// CREATE a new teacher
export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return errorResponse('Unauthorized', 401);
    // Only allow school admins or super admins to create teachers
    if (user.role !== 'SCHOOL_ADMIN' && user.role !== 'SUPER_ADMIN') {
      return errorResponse('Forbidden', 403);
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return errorResponse('Invalid JSON payload', 400);
    }

    const validatedData = TeacherSchema.parse(body);

    const existingUser = await db.user.findUnique({
      where: { email: validatedData.email },
    });

    if (existingUser) {
      return errorResponse(`A user already exists with the email ${validatedData.email}.`, 409, [
        { field: 'email', message: 'A user already exists with this email.' },
      ]);
    }

    // generate a temporary password and hash it
    const tempPassword = randomBytes(8).toString('hex');
    const hashed = await hashPassword(tempPassword);

    let createdUser;
    try {
      createdUser = await db.user.create({
        data: {
          email: validatedData.email,
          name: validatedData.name,
          password: hashed,
          role: 'TEACHER',
          isActive: true,
        },
      });
    } catch (error: unknown) {
      if (error instanceof PrismaClientKnownRequestError && error.code === 'P2002') {
        const target = error.meta?.target;
        const field = Array.isArray(target) ? String(target[0]) : 'email';
        return errorResponse(`A user already exists with this ${field}.`, 409, [
          { field, message: `A user already exists with this ${field}.` },
        ]);
      }
      throw error;
    }

    let teacher;
    try {
      teacher = await db.teacher.create({
        data: {
          userId: createdUser.id,
          qualification: validatedData.qualification,
          specialization: validatedData.specialization,
          experience: validatedData.experience,
          salary: Number(validatedData.salary),
          joiningDate: new Date(),
          phone: validatedData.phone,
          address: validatedData.address,
        },
        include: {
          user: true,
        },
      });
    } catch (creationError) {
      if (createdUser) {
        await db.user.delete({ where: { id: createdUser.id } });
      }
      throw creationError;
    }

    return successResponse(teacher, process.env.NODE_ENV !== 'production' ? `Teacher created successfully. Temporary password: ${tempPassword}` : 'Teacher created successfully', 201);
  } catch (error: unknown) {
    console.error('Create teacher error:', error);

    if (error instanceof z.ZodError) {
      return zodErrorResponse(error);
    }

    if (error instanceof PrismaClientKnownRequestError && error.code === 'P2002') {
      const target = error.meta?.target;
      const field = Array.isArray(target) ? String(target[0]) : 'record';
      return errorResponse(`A record with this ${field} already exists.`, 409, [
        { field, message: `A record with this ${field} already exists.` },
      ]);
    }

    if (error instanceof Error) {
      return errorResponse(error.message, 500);
    }

    return errorResponse('Unable to create teacher', 500);
  }
}
