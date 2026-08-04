import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db, ensureDefaultSchoolAndAcademicYear } from '@/lib/db';
import { FeeSchema } from '@/validators';
import { errorResponse, successResponse, zodErrorResponse } from '@/lib/api-response';

// GET all fees
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const studentId = searchParams.get('studentId');
    const status = searchParams.get('status');

    const where: any = {};
    if (studentId) where.studentId = studentId;
    if (status) where.status = status;

    const fees = await db.fee.findMany({
      where,
      include: {
        student: {
          include: {
            user: true,
            class: true,
          },
        },
      },
      orderBy: { dueDate: 'asc' },
    });

    return successResponse(fees);
  } catch (error) {
    console.error('Get fees error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// CREATE fee
export async function POST(request: NextRequest) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return errorResponse('Invalid JSON payload', 400);
    }

    const validatedData = FeeSchema.parse(body);

    const { school } = await ensureDefaultSchoolAndAcademicYear();

    const studentExists = await db.student.findUnique({ where: { id: validatedData.studentId } });
    if (!studentExists) {
      return errorResponse('Invalid student selected', 400);
    }

    const fee = await db.fee.create({
      data: {
        schoolId: school.id,
        studentId: validatedData.studentId,
        amount: validatedData.amount,
        dueDate: new Date(validatedData.dueDate),
        status: validatedData.status,
      },
      include: {
        student: {
          include: {
            user: true,
            class: true,
          },
        },
      },
    });

    return successResponse(fee, 'Fee record created successfully', 201);
  } catch (error) {
    console.error('Create fee error:', error);

    if (error instanceof z.ZodError) {
      return zodErrorResponse(error);
    }

    if (error instanceof Error) {
      return errorResponse(error.message, 400);
    }

    return errorResponse('Unable to create fee record', 500);
  }
}
