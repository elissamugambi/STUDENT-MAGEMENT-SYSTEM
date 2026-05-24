import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { StudentSchema } from '@/validators';

// GET all students
export async function GET(_request: NextRequest) {
  try {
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

    return NextResponse.json({
      success: true,
      data: students,
    });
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
    const body = await request.json();
    const validatedData = StudentSchema.parse(body);

    const user = await db.user.create({
      data: {
        email: validatedData.email,
        name: validatedData.name,
        password: 'temp-password', // Should be hashed and changed by user
        role: 'STUDENT',
        isActive: true,
      },
    });

    const student = await db.student.create({
      data: {
        userId: user.id,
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

    return NextResponse.json(
      {
        success: true,
        data: student,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create student error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
