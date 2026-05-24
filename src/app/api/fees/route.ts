import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { FeeSchema } from '@/validators';
import { Decimal } from '@prisma/client/runtime/library';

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

    return NextResponse.json({
      success: true,
      data: fees,
    });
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
    const body = await request.json();
    const validatedData = FeeSchema.parse(body);

    const fee = await db.fee.create({
      data: {
        schoolId: body.schoolId || 'default-school',
        studentId: validatedData.studentId,
        amount: new Decimal(validatedData.amount),
        dueDate: new Date(validatedData.dueDate),
        status: validatedData.status,
      },
      include: {
        student: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: fee,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create fee error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
