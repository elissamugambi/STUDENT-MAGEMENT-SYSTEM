import { NextRequest, NextResponse } from 'next/server';
import { getUserFromRequest } from '@/lib/requireAuth';
import { db } from '@/lib/db';
import { generateStudentTranscript, pdfToStream } from '@/lib/pdf-export';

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

    const results = await db.result.findMany({
      where: { studentId: studentRecord.id },
      include: { exam: true },
      orderBy: { createdAt: 'desc' },
    });

    const pdfBuffer = await generateStudentTranscript({
      studentName: studentRecord.user.name,
      studentId: studentRecord.admissionNumber,
      className: studentRecord.class?.name ? `${studentRecord.class.name} ${studentRecord.class.section}` : 'N/A',
      fatherName: 'N/A',
      motherName: 'N/A',
      dateOfBirth: studentRecord.dateOfBirth.toISOString().split('T')[0],
      exams: results.map((result: { exam?: { title?: string | null; subjectId?: string | null; totalMarks?: number | null }; marks?: number | string | null; grade?: string | null }) => ({
        examName: result.exam?.title || 'Exam',
        subject: result.exam?.subjectId || 'Subject',
        marks: Number(result.marks),
        totalMarks: Number(result.exam?.totalMarks || 100),
        grade: result.grade || 'A',
      })),
    });

    const stream = pdfToStream(pdfBuffer);
    return new NextResponse(stream as any, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="transcript-${studentRecord.user.name}.pdf"`,
      },
    });
  } catch (error) {
    console.error('Transcript export error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
