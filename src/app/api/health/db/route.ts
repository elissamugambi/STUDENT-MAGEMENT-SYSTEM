import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ensureDemoData } from '@/lib/seed-demo';

export async function GET(_request: NextRequest) {
  try {
    await ensureDemoData();

    const userCount = await db.user.count();
    const studentCount = await db.student.count();
    const teacherCount = await db.teacher.count();

    return NextResponse.json({
      ok: true,
      message: 'Database connection ok',
      userCount,
      studentCount,
      teacherCount,
    });
  } catch (error) {
    console.error('Health-check DB error:', error);
    return NextResponse.json(
      { ok: false, message: 'Database connection failed', error: String(error) },
      { status: 500 }
    );
  }
}
