import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { getUserFromRequest } from '@/lib/requireAuth';
import { ensureDemoData } from '@/lib/seed-demo';
import { errorResponse, successResponse, zodErrorResponse } from '@/lib/api-response';

export async function GET(request: NextRequest) {
  try {
    await ensureDemoData();

    const user = await getUserFromRequest(request);
    if (!user) {
      return errorResponse('Unauthorized', 401);
    }

    const school = await db.school.findFirst({ orderBy: { createdAt: 'asc' } });
    if (!school) {
      return successResponse([]);
    }

    const notices = await db.notice.findMany({
      where: { schoolId: school.id },
      orderBy: { createdAt: 'desc' },
    });

    return successResponse(notices);
  } catch (error) {
    console.error('Get notices error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return errorResponse('Unauthorized', 401);
    }

    if (user.role === 'STUDENT') {
      return errorResponse('Forbidden', 403);
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return errorResponse('Invalid JSON payload', 400);
    }
    const school = await db.school.findFirst({ orderBy: { createdAt: 'asc' } });

    if (!school) {
      return errorResponse('School not found', 404);
    }

    const payload = body as Record<string, unknown>;
    const notice = await db.notice.create({
      data: {
        schoolId: school.id,
        title: String(payload.title || '').trim(),
        content: String(payload.content || '').trim(),
        visibility: payload.visibility ? String(payload.visibility) : 'PUBLIC',
      },
    });

    return successResponse(notice, 'Notice created successfully', 201);
  } catch (error) {
    console.error('Create notice error:', error);

    if (error instanceof z.ZodError) {
      return zodErrorResponse(error);
    }

    if (error instanceof Error) {
      return errorResponse(error.message, 400);
    }

    return errorResponse('Unable to create notice', 500);
  }
}
