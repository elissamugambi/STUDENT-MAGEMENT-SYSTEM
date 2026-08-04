import { NextRequest, NextResponse } from 'next/server';
import { getUserFromRequest } from '@/lib/requireAuth';
import { db } from '@/lib/db';
import { generateAttendanceCertificate, pdfToStream } from '@/lib/pdf-export';

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const studentRecord = await db.student.findFirst({
      where: { userId: user.id },
      include: {
        class: true,
        user: true,
      },
    });

    if (!studentRecord) {
      return NextResponse.json({ message: 'Student record not found' }, { status: 404 });
    }

    const attendanceRecords = await db.attendance.findMany({
      where: { studentId: studentRecord.id },
      orderBy: { date: 'desc' },
    });

    const presentDays = attendanceRecords.filter((record: { status: string }) => record.status === 'PRESENT').length;
    const totalDays = attendanceRecords.length || 1;
    const attendancePercentage = (presentDays / totalDays) * 100;

    const pdfBuffer = await generateAttendanceCertificate({
      studentName: studentRecord.user.name,
      studentId: studentRecord.admissionNumber,
      className: studentRecord.class?.name ? `${studentRecord.class.name} ${studentRecord.class.section}` : 'N/A',
      academicYear: new Date().getFullYear().toString(),
      totalDays,
      presentDays,
      attendancePercentage,
      issuedDate: new Date().toISOString().split('T')[0],
    });

    const stream = pdfToStream(pdfBuffer);
    return new NextResponse(stream as any, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="attendance-certificate-${studentRecord.user.name}.pdf"`,
      },
    });
  } catch (error) {
    console.error('Attendance certificate export error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
