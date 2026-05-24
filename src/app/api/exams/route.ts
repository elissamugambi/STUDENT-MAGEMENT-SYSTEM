import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ExamSchema } from '@/validators';
// Decimal import removed (unused)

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

    return NextResponse.json({
      success: true,
      data: exams,
    });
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
    const body = await request.json();
    const validatedData = ExamSchema.parse(body);

    const exam = await db.exam.create({
      data: {
        schoolId: body.schoolId || 'default-school',
        classId: body.classId,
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

    return NextResponse.json(
      {
        success: true,
        data: exam,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create exam error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
