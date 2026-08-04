import { NextRequest, NextResponse } from 'next/server';
import { getUserFromRequest } from '@/lib/requireAuth';
import { parseStudentCSV } from '@/lib/csv-import';
import { db } from '@/lib/db';
import { hashPassword } from '@/lib/auth';
import { randomBytes } from 'crypto';

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'SCHOOL_ADMIN' && user.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const formData = await request.formData();
    const file = formData.get('file');
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ message: 'CSV file is required' }, { status: 400 });
    }

    const result = await parseStudentCSV(file);
    if (!result.success) {
      return NextResponse.json({ success: false, message: 'CSV validation failed', errors: result.errors }, { status: 400 });
    }

    const createdStudents = [] as any[];
    for (const row of result.data) {
      const tempPassword = randomBytes(8).toString('hex');
      const hashedPassword = await hashPassword(tempPassword);
      const createdUser = await db.user.create({
        data: {
          email: row.email,
          name: row.name,
          password: hashedPassword,
          role: 'STUDENT',
          isActive: true,
        },
      });

      const createdStudent = await db.student.create({
        data: {
          userId: createdUser.id,
          classId: row.classId || '',
          admissionNumber: row.rollNumber || `STU-${Date.now()}`,
          admissionDate: new Date(),
          dateOfBirth: new Date(row.dateOfBirth || '2000-01-01'),
          gender: 'OTHER',
          phone: row.phone,
          address: row.address,
        },
      });

      createdStudents.push({ student: createdStudent, tempPassword });
    }

    return NextResponse.json({ success: true, imported: createdStudents.length, message: 'Students imported successfully' });
  } catch (error) {
    console.error('CSV import error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
