import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Decimal } from '@prisma/client/runtime/library';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const fee = await db.fee.findUnique({
      where: { id },
      include: {
        student: {
          include: {
            user: true,
            class: true,
          },
        },
      },
    });

    if (!fee) {
      return NextResponse.json(
        { message: 'Fee record not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: fee,
    });
  } catch (error) {
    console.error('Get fee error:', error);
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

    const updateData: any = { ...body };
    if (body.amount) {
      updateData.amount = new Decimal(body.amount);
    }
    if (body.paidDate) {
      updateData.paidDate = new Date(body.paidDate);
    }

    const { id } = await params;

    const fee = await db.fee.update({
      where: { id },
      data: updateData,
      include: {
        student: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: fee,
    });
  } catch (error) {
    console.error('Update fee error:', error);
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
    await db.fee.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: 'Fee record deleted',
    });
  } catch (error) {
    console.error('Delete fee error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
