import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { AttendanceSchema } from '@/validators';
import { errorResponse, successResponse, zodErrorResponse } from '@/lib/api-response';

// GET attendance records
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const studentId = searchParams.get('studentId');
    const date = searchParams.get('date');

    const where: any = {};
    if (studentId) where.studentId = studentId;
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      where.date = {
        gte: startDate,
        lt: endDate,
      };
    }

    const attendance = await db.attendance.findMany({
      where,
      include: {
        student: {
          include: {
            user: true,
          },
        },
        teacher: {
          include: {
            user: true,
          },
        },
      },
      orderBy: { date: 'desc' },
    });

    return successResponse(attendance);
  } catch (error) {
    console.error('Get attendance error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// CREATE attendance record
export async function POST(request: NextRequest) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return errorResponse('Invalid JSON payload', 400);
    }

    const validatedData = AttendanceSchema.parse(body);

    const attendance = await db.attendance.create({
      data: {
        studentId: validatedData.studentId,
        teacherId: validatedData.teacherId,
        date: new Date(validatedData.date),
        status: validatedData.status,
        remark: validatedData.remark,
      },
      include: {
        student: true,
        teacher: true,
      },
    });

    return successResponse(attendance, 'Attendance record created successfully', 201);
  } catch (error) {
    console.error('Create attendance error:', error);

    if (error instanceof z.ZodError) {
      return zodErrorResponse(error);
    }

    if (error instanceof Error) {
      return errorResponse(error.message, 400);
    }

    return errorResponse('Unable to create attendance record', 500);
  }
}
