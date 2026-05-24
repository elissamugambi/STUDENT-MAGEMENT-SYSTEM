'use server';

import { db } from '@/lib/db';
import { hashPassword } from '@/lib/auth';

/**
 * Server action to create a new student
 */
export async function createStudent(data: any) {
  try {
    // Create user account
    const user = await db.user.create({
      data: {
        email: data.email,
        name: data.name,
        password: await hashPassword(data.password || 'DefaultPassword123'),
        role: 'STUDENT',
        isActive: true,
      },
    });

    // Create student profile
    const student = await db.student.create({
      data: {
        userId: user.id,
        classId: data.classId,
        admissionNumber: data.admissionNumber,
        admissionDate: new Date(data.admissionDate),
        dateOfBirth: new Date(data.dateOfBirth),
        gender: data.gender,
        phone: data.phone,
        address: data.address,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
        country: data.country,
      },
    });

    return { success: true, student };
  } catch (error) {
    console.error('Error creating student:', error);
    return { success: false, error: 'Failed to create student' };
  }
}

/**
 * Server action to update a student
 */
export async function updateStudent(id: string, data: any) {
  try {
    const student = await db.student.update({
      where: { id },
      data: {
        ...data,
        user: {
          update: {
            name: data.name,
            email: data.email,
          },
        },
      },
    });

    return { success: true, student };
  } catch (error) {
    console.error('Error updating student:', error);
    return { success: false, error: 'Failed to update student' };
  }
}

/**
 * Server action to delete a student
 */
export async function deleteStudent(id: string) {
  try {
    const student = await db.student.findUnique({ where: { id } });
    if (!student) {
      return { success: false, error: 'Student not found' };
    }

    await db.student.delete({ where: { id } });
    await db.user.delete({ where: { id: student.userId } });

    return { success: true, message: 'Student deleted successfully' };
  } catch (error) {
    console.error('Error deleting student:', error);
    return { success: false, error: 'Failed to delete student' };
  }
}
