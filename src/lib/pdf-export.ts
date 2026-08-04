import PDFDocument from 'pdfkit';
import { Readable } from 'stream';

export interface StudentTranscriptData {
  studentName: string;
  studentId: string;
  className: string;
  fatherName: string;
  motherName: string;
  dateOfBirth: string;
  exams: Array<{
    examName: string;
    subject: string;
    marks: number;
    totalMarks: number;
    grade: string;
  }>;
}

export interface FeeReceiptData {
  receiptNumber: string;
  studentName: string;
  studentId: string;
  amount: number;
  paymentDate: string;
  paymentMethod: string;
  academicYear: string;
  description: string;
}

export interface AttendanceCertificateData {
  studentName: string;
  studentId: string;
  className: string;
  academicYear: string;
  totalDays: number;
  presentDays: number;
  attendancePercentage: number;
  issuedDate: string;
}

export async function generateStudentTranscript(data: StudentTranscriptData): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      const chunks: Buffer[] = [];

      doc.on('data', (chunk) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      // Header
      doc.fontSize(20).font('Helvetica-Bold').text('Student Transcript', { align: 'center' });
      doc.moveDown(0.5);
      doc.fontSize(10).font('Helvetica').text('_______________________________________________________________', { align: 'center' });
      doc.moveDown(0.5);

      // Student Info
      doc.fontSize(12).font('Helvetica-Bold').text('Student Information');
      doc.fontSize(10).font('Helvetica');
      doc.text(`Name: ${data.studentName}`);
      doc.text(`Student ID: ${data.studentId}`);
      doc.text(`Class: ${data.className}`);
      doc.text(`Father Name: ${data.fatherName}`);
      doc.text(`Mother Name: ${data.motherName}`);
      doc.text(`Date of Birth: ${data.dateOfBirth}`);

      doc.moveDown(0.5);
      doc.fontSize(10).font('Helvetica').text('_______________________________________________________________', { align: 'center' });
      doc.moveDown(0.5);

      // Academic Results
      doc.fontSize(12).font('Helvetica-Bold').text('Academic Results');
      doc.moveDown(0.3);

      if (data.exams.length === 0) {
        doc.fontSize(10).font('Helvetica').text('No academic results available yet.');
        doc.moveDown(0.5);
      } else {
        // Table headers
        const tableTop = doc.y;
        const col1 = 50;
      const col2 = 150;
      const col3 = 250;
      const col4 = 320;
      const col5 = 380;
      const rowHeight = 25;

        doc.fontSize(10).font('Helvetica-Bold');
        doc.text('Exam', col1, tableTop);
        doc.text('Subject', col2, tableTop);
        doc.text('Marks', col3, tableTop);
        doc.text('Total', col4, tableTop);
        doc.text('Grade', col5, tableTop);

        doc.fontSize(10).font('Helvetica');
        let yPosition = tableTop + rowHeight;

        // Table rows
        data.exams.forEach((exam) => {
          doc.text(exam.examName, col1, yPosition);
          doc.text(exam.subject, col2, yPosition);
          doc.text(exam.marks.toString(), col3, yPosition);
          doc.text(exam.totalMarks.toString(), col4, yPosition);
          doc.text(exam.grade, col5, yPosition);
          yPosition += rowHeight;
        });
      }

      // Footer
      doc.moveDown(1);
      doc.fontSize(9).font('Helvetica').text('This is an official document from the School Management System', { align: 'center' });

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

export async function generateFeeReceipt(data: FeeReceiptData): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      const chunks: Buffer[] = [];

      doc.on('data', (chunk) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      // Header
      doc.fontSize(18).font('Helvetica-Bold').text('FEE RECEIPT', { align: 'center' });
      doc.moveDown(0.3);
      doc.fontSize(10).font('Helvetica').text('_______________________________________________________________', { align: 'center' });
      doc.moveDown(0.5);

      // Receipt details
      doc.fontSize(10).font('Helvetica');
      doc.text(`Receipt Number: ${data.receiptNumber}`);
      doc.text(`Date: ${data.paymentDate}`);
      doc.moveDown(0.3);

      // Student info
      doc.fontSize(11).font('Helvetica-Bold').text('Student Details');
      doc.fontSize(10).font('Helvetica');
      doc.text(`Name: ${data.studentName}`);
      doc.text(`Student ID: ${data.studentId}`);
      doc.text(`Academic Year: ${data.academicYear}`);
      doc.moveDown(0.5);

      // Payment details
      doc.fontSize(11).font('Helvetica-Bold').text('Payment Details');
      doc.fontSize(10).font('Helvetica');
      doc.text(`Description: ${data.description}`);
      doc.text(`Amount: ₹${data.amount.toFixed(2)}`);
      doc.text(`Payment Method: ${data.paymentMethod}`);
      doc.moveDown(0.5);

      // Amount box
      doc.fontSize(12).font('Helvetica-Bold');
      doc.rect(50, doc.y, 500, 40).stroke();
      doc.text(`Total Amount: ₹${data.amount.toFixed(2)}`, 60, doc.y + 10, { width: 480, align: 'center' });

      // Footer
      doc.moveDown(2);
      doc.fontSize(9).font('Helvetica').text('Thank you for your payment. Please keep this receipt for your records.', { align: 'center' });
      doc.text('This is an official document from the School Management System', { align: 'center' });

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

export async function generateAttendanceCertificate(data: AttendanceCertificateData): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      const chunks: Buffer[] = [];

      doc.on('data', (chunk) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      // Title
      doc.fontSize(20).font('Helvetica-Bold').text('Attendance Certificate', { align: 'center' });
      doc.moveDown(1);

      // Certificate content
      doc.fontSize(14).font('Helvetica').text('This is to certify that', { align: 'center' });
      doc.moveDown(0.3);
      doc.fontSize(16).font('Helvetica-Bold').text(data.studentName, { align: 'center', underline: true });
      doc.moveDown(0.3);
      doc.fontSize(12).font('Helvetica').text('(Student ID: ' + data.studentId + ')', { align: 'center' });
      doc.moveDown(0.5);

      doc.fontSize(12).font('Helvetica').text(`has maintained an attendance of ${data.attendancePercentage.toFixed(1)}% (${data.presentDays} out of ${data.totalDays} days)`, { align: 'center' });
      doc.moveDown(0.3);
      doc.fontSize(12).font('Helvetica').text(`in class ${data.className} for the academic year ${data.academicYear}`, { align: 'center' });
      doc.moveDown(1);

      // Signature area
      doc.fontSize(10).font('Helvetica').text('_______________________');
      doc.moveDown(0.2);
      doc.fontSize(10).font('Helvetica').text('School Principal');
      doc.moveDown(0.5);
      doc.fontSize(10).font('Helvetica').text(`Date: ${data.issuedDate}`);

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

// Utility to convert PDF to stream for response
export function pdfToStream(buffer: Buffer): Readable {
  const readable = new Readable();
  readable.push(buffer);
  readable.push(null);
  return readable;
}
