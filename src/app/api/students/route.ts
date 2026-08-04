import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { StudentSchema } from '@/validators';
import { getUserFromRequest } from '@/lib/requireAuth';
import { hashPassword } from '@/lib/auth';
import { randomBytes } from 'crypto';
import { errorResponse, successResponse, zodErrorResponse } from '@/lib/api-response';

// GET all students
export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return errorResponse('Unauthorized', 401);
    }

    const students = await db.student.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
        class: true,
      },
    });

    return successResponse(students);
  } catch (error) {
    console.error('Get students error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// CREATE a new student
export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return errorResponse('Unauthorized', 401);
    // Only allow school admins or super admins to create students
    if (user.role !== 'SCHOOL_ADMIN' && user.role !== 'SUPER_ADMIN') {
      return errorResponse('Forbidden', 403);
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return errorResponse('Invalid JSON payload', 400);
    }

    const validatedData = StudentSchema.parse(body);

    // generate a temporary password and hash it
    const tempPassword = randomBytes(8).toString('hex');
    const hashed = await hashPassword(tempPassword);

    const createdUser = await db.user.create({
      data: {
        email: validatedData.email,
        name: validatedData.name,
        password: hashed,
        role: 'STUDENT',
        isActive: true,
      },
    });

    const student = await db.student.create({
      data: {
        userId: createdUser.id,
        classId: validatedData.classId,
        admissionNumber: validatedData.admissionNumber,
        admissionDate: new Date(),
        dateOfBirth: new Date(validatedData.dateOfBirth),
        gender: validatedData.gender,
        phone: validatedData.phone,
        address: validatedData.address,
      },
      include: {
        user: true,
        class: true,
      },
    });

    return successResponse(student, process.env.NODE_ENV !== 'production' ? `Student created successfully. Temporary password: ${tempPassword}` : 'Student created successfully', 201);
  } catch (error) {
    console.error('Create student error:', error);

    if (error instanceof z.ZodError) {
      return zodErrorResponse(error);
    }

    if (error instanceof Error) {
      return errorResponse(error.message, 400);
    }

    return errorResponse('Unable to create student', 500);
  }
}
