import { NextRequest, NextResponse } from 'next/server';
import { ensureDemoData } from '@/lib/seed-demo';

export async function POST(_request: NextRequest) {
  try {
    await ensureDemoData();
    return NextResponse.json({ success: true, message: 'Demo data ensured' });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json({ message: 'Failed to seed data' }, { status: 500 });
  }
}
