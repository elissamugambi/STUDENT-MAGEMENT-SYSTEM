import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db, ensureDefaultSchoolAndAcademicYear } from '@/lib/db';
import { ExamSchema } from '@/validators';
import { errorResponse, successResponse, zodErrorResponse } from '@/lib/api-response';

// GET all exams
export async function GET(_request: NextRequest) {
  try {
    const { searchParams } = new URL(_request.url);
    const classId = searchParams.get('classId');

    const where = classId ? { classId } : {};

    const exams = await db.exam.findMany({
      where,
      include: {
        class: true,
        subject: true,
        results: true,
      },
      orderBy: { examDate: 'desc' },
    });

    return successResponse(exams);
  } catch (error) {
    console.error('Get exams error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// CREATE exam
export async function POST(request: NextRequest) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return errorResponse('Invalid JSON payload', 400);
    }

    const validatedData = ExamSchema.parse(body);

    const { school } = await ensureDefaultSchoolAndAcademicYear();

    const classExists = await db.class.findUnique({ where: { id: validatedData.classId } });
    if (!classExists) {
      return errorResponse('Invalid class selected', 400);
    }

    const subjectExists = await db.subject.findUnique({ where: { id: validatedData.subjectId } });
    if (!subjectExists) {
      return errorResponse('Invalid subject selected', 400);
    }

    const exam = await db.exam.create({
      data: {
        schoolId: school.id,
        classId: validatedData.classId,
        subjectId: validatedData.subjectId,
        title: validatedData.title,
        code: validatedData.code,
        examDate: new Date(validatedData.examDate),
        duration: validatedData.duration,
        totalMarks: validatedData.totalMarks,
        status: 'SCHEDULED',
      },
      include: {
        class: true,
        subject: true,
      },
    });

    return successResponse(exam, 'Exam created successfully', 201);
  } catch (error) {
    console.error('Create exam error:', error);

    if (error instanceof z.ZodError) {
      return zodErrorResponse(error);
    }

    if (error instanceof Error) {
      return errorResponse(error.message, 400);
    }

    return errorResponse('Unable to create exam', 500);
  }
}
