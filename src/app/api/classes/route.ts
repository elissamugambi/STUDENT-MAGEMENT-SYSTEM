import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db, ensureDefaultSchoolAndAcademicYear } from '@/lib/db';
import { ClassSchema } from '@/validators';
import { errorResponse, successResponse, zodErrorResponse } from '@/lib/api-response';

// GET all classes
export async function GET(_request: NextRequest) {
  try {
    const classes = await db.class.findMany({
      include: {
        school: true,
        teacher: {
          include: {
            user: true,
          },
        },
        students: true,
        subjects: true,
      },
    });

    return successResponse(classes);
  } catch (error) {
    console.error('Get classes error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// CREATE a new class
export async function POST(request: NextRequest) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return errorResponse('Invalid JSON payload', 400);
    }

    const validatedData = ClassSchema.parse(body);

    const { school, academicYear } = await ensureDefaultSchoolAndAcademicYear();

    const classRecord = await db.class.create({
      data: {
        schoolId: school.id,
        academicYearId: academicYear.id,
        name: validatedData.name,
        section: validatedData.section,
        gradeLevel: validatedData.gradeLevel,
        teacherId: validatedData.teacherId,
        capacity: validatedData.capacity,
        roomNumber: validatedData.roomNumber,
      },
      include: {
        teacher: true,
        students: true,
      },
    });

    return successResponse(classRecord, 'Class created successfully', 201);
  } catch (error) {
    console.error('Create class error:', error);

    if (error instanceof z.ZodError) {
      return zodErrorResponse(error);
    }

    if (error instanceof Error) {
      return errorResponse(error.message, 400);
    }

    return errorResponse('Unable to create class', 500);
  }
}
