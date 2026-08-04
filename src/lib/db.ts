import { PrismaClient } from '@prisma/client/edge';

declare global {
  var prisma: PrismaClient | undefined;
}

export const db =
  global.prisma ||
  new PrismaClient({
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'error', 'warn']
        : ['error'],
  });

if (process.env.NODE_ENV !== 'production') global.prisma = db;

export async function ensureDefaultSchoolAndAcademicYear() {
  const existingSchool = await db.school.findFirst({
    orderBy: { createdAt: 'asc' },
  });

  if (existingSchool) {
    const currentYear = new Date().getFullYear().toString();
    const existingAcademicYear = await db.academicYear.findFirst({
      where: {
        schoolId: existingSchool.id,
        year: currentYear,
      },
    });

    if (existingAcademicYear) {
      return { school: existingSchool, academicYear: existingAcademicYear };
    }

    const academicYear = await db.academicYear.create({
      data: {
        schoolId: existingSchool.id,
        year: currentYear,
        startDate: new Date(`${currentYear}-01-01T00:00:00.000Z`),
        endDate: new Date(`${Number(currentYear) + 1}-12-31T23:59:59.999Z`),
        isActive: true,
      },
    });

    return { school: existingSchool, academicYear };
  }

  const currentYear = new Date().getFullYear().toString();
  const school = await db.school.create({
    data: {
      name: 'Default School',
      email: 'admin@school.com',
      phone: '+1-555-0100',
      address: '123 Main Street',
      city: 'Nairobi',
      state: 'Nairobi',
      zipCode: '00100',
      country: 'Kenya',
    },
  });

  const academicYear = await db.academicYear.create({
    data: {
      schoolId: school.id,
      year: currentYear,
      startDate: new Date(`${currentYear}-01-01T00:00:00.000Z`),
      endDate: new Date(`${Number(currentYear) + 1}-12-31T23:59:59.999Z`),
      isActive: true,
    },
  });

  return { school, academicYear };
}
