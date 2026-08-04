import { NextRequest, NextResponse } from 'next/server';
import { getUserFromRequest } from '@/lib/requireAuth';
import { parseTeacherCSV } from '@/lib/csv-import';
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

    const result = await parseTeacherCSV(file);
    if (!result.success) {
      return NextResponse.json({ success: false, message: 'CSV validation failed', errors: result.errors }, { status: 400 });
    }

    const createdTeachers = [] as any[];
    for (const row of result.data) {
      const tempPassword = randomBytes(8).toString('hex');
      const hashedPassword = await hashPassword(tempPassword);
      const createdUser = await db.user.create({
        data: {
          email: row.email,
          name: row.name,
          password: hashedPassword,
          role: 'TEACHER',
          isActive: true,
        },
      });

      const createdTeacher = await db.teacher.create({
        data: {
          userId: createdUser.id,
          qualification: row.qualification || 'N/A',
          specialization: row.specialization || 'General',
          experience: 0,
          salary: 0,
          joiningDate: new Date(),
          phone: row.phone,
          address: row.department || 'N/A',
        },
      });

      createdTeachers.push({ teacher: createdTeacher, tempPassword });
    }

    return NextResponse.json({ success: true, imported: createdTeachers.length, message: 'Teachers imported successfully' });
  } catch (error) {
    console.error('Teacher CSV import error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
