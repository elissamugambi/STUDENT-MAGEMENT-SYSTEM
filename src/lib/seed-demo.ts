import { db } from '@/lib/db';
import { hashPassword } from '@/lib/auth';

const DEMO_CREDENTIALS = {
  admin: { email: 'admin@example.com', password: 'admin123' },
  teacher: { email: 'teacher@example.com', password: 'teacher123' },
  student: { email: 'student@example.com', password: 'student123' },
};

export async function ensureDemoData() {
  const existingUsers = await db.user.count();
  if (existingUsers > 0) {
    const adminUser = await db.user.findUnique({ where: { email: DEMO_CREDENTIALS.admin.email } });
    if (!adminUser) {
      const adminPassword = await hashPassword(DEMO_CREDENTIALS.admin.password);
      const adminUserRecord = await db.user.create({
        data: {
          email: DEMO_CREDENTIALS.admin.email,
          name: 'Admin User',
          password: adminPassword,
          role: 'SCHOOL_ADMIN',
          isActive: true,
        },
      });
      const school = await db.school.findFirst({ orderBy: { createdAt: 'asc' } });
      if (school) {
        await db.admin.create({ data: { userId: adminUserRecord.id, schoolId: school.id } });
      }
    }
    return;
  }

  const adminPassword = await hashPassword(DEMO_CREDENTIALS.admin.password);
  const teacherPassword = await hashPassword(DEMO_CREDENTIALS.teacher.password);
  const studentPassword = await hashPassword(DEMO_CREDENTIALS.student.password);

  const school = await db.school.create({
    data: {
      name: 'EduHub Academy',
      email: 'admin@eduhub.edu',
      phone: '+254700000000',
      address: '123 Learning Avenue',
      city: 'Nairobi',
      state: 'Nairobi',
      zipCode: '00100',
      country: 'Kenya',
    },
  });

  const academicYear = await db.academicYear.create({
    data: {
      schoolId: school.id,
      year: new Date().getFullYear().toString(),
      startDate: new Date(`${new Date().getFullYear()}-01-01T00:00:00.000Z`),
      endDate: new Date(`${new Date().getFullYear() + 1}-12-31T23:59:59.999Z`),
      isActive: true,
    },
  });

  const adminUser = await db.user.create({
    data: {
      email: DEMO_CREDENTIALS.admin.email,
      name: 'Admin User',
      password: adminPassword,
      role: 'SCHOOL_ADMIN',
      isActive: true,
    },
  });

  await db.admin.create({ data: { userId: adminUser.id, schoolId: school.id } });

  const teacherUser = await db.user.create({
    data: {
      email: DEMO_CREDENTIALS.teacher.email,
      name: 'Teacher User',
      password: teacherPassword,
      role: 'TEACHER',
      isActive: true,
    },
  });

  const teacher = await db.teacher.create({
    data: {
      userId: teacherUser.id,
      qualification: 'M.Ed',
      specialization: 'Mathematics',
      experience: 8,
      salary: 65000,
      joiningDate: new Date('2021-01-15T00:00:00.000Z'),
      phone: '+254711111111',
      address: '456 Education Road',
      city: 'Nairobi',
      state: 'Nairobi',
      zipCode: '00100',
      country: 'Kenya',
    },
  });

  const classRecord = await db.class.create({
    data: {
      schoolId: school.id,
      academicYearId: academicYear.id,
      name: 'Grade 10',
      section: 'A',
      gradeLevel: 10,
      teacherId: teacher.id,
      capacity: 40,
      roomNumber: '101',
    },
  });

  const studentUser = await db.user.create({
    data: {
      email: DEMO_CREDENTIALS.student.email,
      name: 'Student User',
      password: studentPassword,
      role: 'STUDENT',
      isActive: true,
    },
  });

  await db.student.create({
    data: {
      userId: studentUser.id,
      classId: classRecord.id,
      admissionNumber: 'ADM-1001',
      admissionDate: new Date('2024-01-15T00:00:00.000Z'),
      dateOfBirth: new Date('2009-03-10T00:00:00.000Z'),
      gender: 'MALE',
      phone: '+254722222222',
      address: '789 Student Lane',
      city: 'Nairobi',
      state: 'Nairobi',
      zipCode: '00100',
      country: 'Kenya',
    },
  });
}
