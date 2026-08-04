import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { ResultSchema } from '@/validators';
import { calculateGPA, calculateGrade } from '@/utils';
import { errorResponse, successResponse, zodErrorResponse } from '@/lib/api-response';

// GET results
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const studentId = searchParams.get('studentId');
    const examId = searchParams.get('examId');

    const where: any = {};
    if (studentId) where.studentId = studentId;
    if (examId) where.examId = examId;

    const results = await db.result.findMany({
      where,
      include: {
        exam: {
          include: {
            subject: true,
            class: true,
          },
        },
        student: {
          include: {
            user: true,
          },
        },
      },
    });

    return successResponse(results);
  } catch (error) {
    console.error('Get results error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// CREATE result
export async function POST(request: NextRequest) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return errorResponse('Invalid JSON payload', 400);
    }

    const validatedData = ResultSchema.parse(body);

    // Get exam to find total marks
    const exam = await db.exam.findUnique({
      where: { id: validatedData.examId },
    });

    if (!exam) {
      return errorResponse('Exam not found', 404);
    }

    // Validate marks
    if (validatedData.marks > exam.totalMarks) {
      return errorResponse(`Marks cannot exceed total marks (${exam.totalMarks})`, 400);
    }

    const grade = calculateGrade(validatedData.marks, exam.totalMarks);
    const gpa = calculateGPA(validatedData.marks, exam.totalMarks);

    const result = await db.result.create({
      data: {
        examId: validatedData.examId,
        studentId: validatedData.studentId,
        marks: validatedData.marks,
        grade,
        gpa: gpa,
      },
      include: {
        exam: true,
        student: true,
      },
    });

    return successResponse(result, 'Result created successfully', 201);
  } catch (error) {
    console.error('Create result error:', error);

    if (error instanceof z.ZodError) {
      return zodErrorResponse(error);
    }

    if (error instanceof Error) {
      return errorResponse(error.message, 400);
    }

    return errorResponse('Unable to create result', 500);
  }
}
