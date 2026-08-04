import { NextRequest } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { getUserFromRequest } from '@/lib/requireAuth';
import { TeacherUpdateSchema } from '@/validators';
import { errorResponse, successResponse, zodErrorResponse } from '@/lib/api-response';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return errorResponse('Unauthorized', 401);

    const { id } = await params;
    const teacher = await db.teacher.findUnique({
      where: { id },
      include: {
        user: true,
        classes: true,
        subjects: true,
      },
    });

    if (!teacher) {
      return errorResponse('Teacher not found', 404);
    }

    return successResponse(teacher);
  } catch (error) {
    console.error('Get teacher error:', error);
    return errorResponse('Internal server error', 500);
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return errorResponse('Unauthorized', 401);
    if (user.role !== 'SCHOOL_ADMIN' && user.role !== 'SUPER_ADMIN') {
      return errorResponse('Forbidden', 403);
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return errorResponse('Invalid JSON payload', 400);
    }

    const validatedData = TeacherUpdateSchema.parse(body);
    const { id } = await params;

    const teacher = await db.teacher.update({
      where: { id },
      data: {
        qualification: validatedData.qualification,
        specialization: validatedData.specialization,
        experience: validatedData.experience,
        salary: validatedData.salary !== undefined ? Number(validatedData.salary) : undefined,
        phone: validatedData.phone,
        address: validatedData.address,
        user:
          validatedData.name || validatedData.email
            ? {
                update: {
                  name: validatedData.name,
                  email: validatedData.email,
                },
              }
            : undefined,
      },
      include: {
        user: true,
      },
    });

    return successResponse(teacher);
  } catch (error) {
    console.error('Update teacher error:', error);

    if (error instanceof z.ZodError) {
      return zodErrorResponse(error);
    }

    if (error instanceof Error) {
      return errorResponse(error.message, 400);
    }

    return errorResponse('Unable to update teacher', 500);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return errorResponse('Unauthorized', 401);
    if (user.role !== 'SCHOOL_ADMIN' && user.role !== 'SUPER_ADMIN') {
      return errorResponse('Forbidden', 403);
    }

    const { id } = await params;
    await db.teacher.delete({ where: { id } });

    return successResponse({ id }, 'Teacher deleted successfully');
  } catch (error) {
    console.error('Delete teacher error:', error);
    return errorResponse('Internal server error', 500);
  }
}
