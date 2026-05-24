import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
// Decimal import removed (unused)

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const exam = await db.exam.findUnique({
      where: { id },
      include: {
        class: true,
        subject: true,
        results: {
          include: {
            student: {
              include: {
                user: true,
              },
            },
          },
        },
      },
    });

    if (!exam) {
      return NextResponse.json(
        { message: 'Exam not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: exam,
    });
  } catch (error) {
    console.error('Get exam error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const body = await request.json();

    const { id } = await params;

    const exam = await db.exam.update({
      where: { id },
      data: body,
      include: {
        class: true,
        subject: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: exam,
    });
  } catch (error) {
    console.error('Update exam error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await db.exam.delete({ where: { id } });

    return NextResponse.json({ success: true, message: 'Exam deleted successfully' });
  } catch (error) {
    console.error('Delete exam error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
