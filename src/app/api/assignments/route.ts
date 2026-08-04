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

    const assignments = await db.assignment.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        teacher: { include: { user: { select: { name: true } } } },
      },
    });

    return successResponse(assignments);
  } catch (error) {
    console.error('Get assignments error:', error);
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
    const teacher = await db.teacher.findFirst({ where: { userId: user.id } });

    if (!teacher) {
      return errorResponse('Teacher profile not found', 404);
    }

    const payload = body as Record<string, unknown>;
    const assignment = await db.assignment.create({
      data: {
        teacherId: teacher.id,
        title: String(payload.title || '').trim(),
        description: payload.description ? String(payload.description) : null,
        dueDate: new Date(String(payload.dueDate || '')),
        fileUrl: payload.fileUrl ? String(payload.fileUrl) : null,
        classId: payload.classId ? String(payload.classId) : null,
        studentId: payload.studentId ? String(payload.studentId) : null,
      },
    });

    return successResponse(assignment, 'Assignment created successfully', 201);
  } catch (error) {
    console.error('Create assignment error:', error);

    if (error instanceof z.ZodError) {
      return zodErrorResponse(error);
    }

    if (error instanceof Error) {
      return errorResponse(error.message, 400);
    }

    return errorResponse('Unable to create assignment', 500);
  }
}
