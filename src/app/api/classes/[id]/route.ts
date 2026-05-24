import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const classRecord = await db.class.findUnique({
      where: { id },
      include: {
        school: true,
        teacher: {
          include: {
            user: true,
          },
        },
        students: {
          include: {
            user: true,
          },
        },
        subjects: true,
      },
    });

    if (!classRecord) {
      return NextResponse.json({ message: 'Class not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: classRecord });
  } catch (error) {
    console.error('Get class error:', error);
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

    const classRecord = await db.class.update({
      where: { id },
      data: body,
      include: {
        teacher: true,
        students: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: classRecord,
    });
  } catch (error) {
    console.error('Update class error:', error);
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
    await db.class.delete({ where: { id } });

    return NextResponse.json({ success: true, message: 'Class deleted successfully' });
  } catch (error) {
    console.error('Delete class error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
