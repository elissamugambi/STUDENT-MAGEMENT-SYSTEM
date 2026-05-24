'use server';

import { db } from '@/lib/db';
import { hashPassword } from '@/lib/auth';
import { Decimal } from '@prisma/client/runtime/library';

/**
 * Server action to create a new teacher
 */
export async function createTeacher(data: any) {
  try {
    const user = await db.user.create({
      data: {
        email: data.email,
        name: data.name,
        password: await hashPassword(data.password || 'DefaultPassword123'),
        role: 'TEACHER',
        isActive: true,
      },
    });

    const teacher = await db.teacher.create({
      data: {
        userId: user.id,
        qualification: data.qualification,
        specialization: data.specialization,
        experience: data.experience,
        salary: new Decimal(data.salary),
        joiningDate: new Date(data.joiningDate),
        phone: data.phone,
        address: data.address,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
        country: data.country,
      },
    });

    return { success: true, teacher };
  } catch (error) {
    console.error('Error creating teacher:', error);
    return { success: false, error: 'Failed to create teacher' };
  }
}

/**
 * Server action to update a teacher
 */
export async function updateTeacher(id: string, data: any) {
  try {
    const teacher = await db.teacher.update({
      where: { id },
      data: {
        ...data,
        salary: data.salary ? new Decimal(data.salary) : undefined,
        user: {
          update: {
            name: data.name,
            email: data.email,
          },
        },
      },
    });

    return { success: true, teacher };
  } catch (error) {
    console.error('Error updating teacher:', error);
    return { success: false, error: 'Failed to update teacher' };
  }
}

/**
 * Server action to delete a teacher
 */
export async function deleteTeacher(id: string) {
  try {
    const teacher = await db.teacher.findUnique({ where: { id } });
    if (!teacher) {
      return { success: false, error: 'Teacher not found' };
    }

    await db.teacher.delete({ where: { id } });
    await db.user.delete({ where: { id: teacher.userId } });

    return { success: true, message: 'Teacher deleted successfully' };
  } catch (error) {
    console.error('Error deleting teacher:', error);
    return { success: false, error: 'Failed to delete teacher' };
  }
}
