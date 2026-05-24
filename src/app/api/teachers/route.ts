import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { TeacherSchema } from '@/validators';

// GET all teachers
export async function GET(_request: NextRequest) {
  try {
    const teachers = await db.teacher.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: teachers,
    });
  } catch (error) {
    console.error('Get teachers error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// CREATE a new teacher
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = TeacherSchema.parse(body);

    const user = await db.user.create({
      data: {
        email: validatedData.email,
        name: validatedData.name,
        password: 'temp-password',
        role: 'TEACHER',
        isActive: true,
      },
    });

    const teacher = await db.teacher.create({
      data: {
        userId: user.id,
        qualification: validatedData.qualification,
        specialization: validatedData.specialization,
        experience: validatedData.experience,
        salary: new Decimal(validatedData.salary),
        joiningDate: new Date(),
        phone: validatedData.phone,
        address: validatedData.address,
      },
      include: {
        user: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: teacher,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create teacher error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Need to import Decimal for salary field
import { Decimal } from '@prisma/client/runtime/library';
