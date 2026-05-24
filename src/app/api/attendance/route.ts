import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { AttendanceSchema } from '@/validators';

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

    return NextResponse.json({
      success: true,
      data: attendance,
    });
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
    const body = await request.json();
    const validatedData = AttendanceSchema.parse(body);

    const attendance = await db.attendance.create({
      data: {
        studentId: validatedData.studentId,
        teacherId: body.teacherId,
        date: new Date(validatedData.date),
        status: validatedData.status,
        remark: validatedData.remark,
      },
      include: {
        student: true,
        teacher: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: attendance,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create attendance error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
