import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ClassSchema } from '@/validators';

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

    return NextResponse.json({
      success: true,
      data: classes,
    });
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
    const body = await request.json();
    const validatedData = ClassSchema.parse(body);

    const classRecord = await db.class.create({
      data: {
        schoolId: 'default-school', // Should be dynamically set
        academicYearId: 'default-year', // Should be dynamically set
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

    return NextResponse.json(
      {
        success: true,
        data: classRecord,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create class error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
