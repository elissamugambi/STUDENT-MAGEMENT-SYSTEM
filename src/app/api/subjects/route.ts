import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { successResponse } from '@/lib/api-response';

export async function GET(_request: NextRequest) {
  try {
    const subjects = await db.subject.findMany({
      include: {
        class: true,
        teacher: true,
      },
      orderBy: { name: 'asc' },
    });

    return successResponse(subjects);
  } catch (error) {
    console.error('Get subjects error:', error);
    return new Response(JSON.stringify({ message: 'Internal server error' }), { status: 500 });
  }
}
