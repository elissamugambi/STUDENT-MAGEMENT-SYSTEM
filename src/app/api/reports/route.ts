import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getUserFromRequest } from '@/lib/requireAuth';
import { ensureDemoData } from '@/lib/seed-demo';

export async function GET(request: NextRequest) {
  try {
    await ensureDemoData();

    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const [studentCount, teacherCount, attendanceCount, feeCount] = await Promise.all([
      db.student.count(),
      db.teacher.count(),
      db.attendance.count(),
      db.fee.count(),
    ]);

    const fees = await db.fee.findMany({ select: { amount: true, status: true } });
    const totalCollected = fees.filter((fee: { status: string }) => fee.status === 'PAID').reduce((sum: number, fee: { amount: number }) => sum + fee.amount, 0);
    const pendingAmount = fees.filter((fee: { status: string }) => fee.status !== 'PAID').reduce((sum: number, fee: { amount: number }) => sum + fee.amount, 0);

    return NextResponse.json({
      success: true,
      data: {
        studentCount,
        teacherCount,
        attendanceCount,
        feeCount,
        totalCollected,
        pendingAmount,
      },
    });
  } catch (error) {
    console.error('Get reports error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
