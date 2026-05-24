import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ResultSchema } from '@/validators';
import { calculateGPA, calculateGrade } from '@/utils';
import { Decimal } from '@prisma/client/runtime/library';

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

    return NextResponse.json({
      success: true,
      data: results,
    });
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
    const body = await request.json();
    const validatedData = ResultSchema.parse(body);

    // Get exam to find total marks
    const exam = await db.exam.findUnique({
      where: { id: validatedData.examId },
    });

    if (!exam) {
      return NextResponse.json(
        { message: 'Exam not found' },
        { status: 404 }
      );
    }

    // Validate marks
    if (validatedData.marks > exam.totalMarks) {
      return NextResponse.json(
        { message: `Marks cannot exceed total marks (${exam.totalMarks})` },
        { status: 400 }
      );
    }

    const grade = calculateGrade(validatedData.marks, exam.totalMarks);
    const gpa = calculateGPA(validatedData.marks, exam.totalMarks);

    const result = await db.result.create({
      data: {
        examId: validatedData.examId,
        studentId: validatedData.studentId,
        marks: validatedData.marks,
        grade,
        gpa: new Decimal(gpa),
      },
      include: {
        exam: true,
        student: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: result,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create result error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
