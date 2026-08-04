import nodemailer from 'nodemailer';

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

// Create transporter with fallback to console logging in development
let transporter: nodemailer.Transporter | null = null;

if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
  transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT || '587'),
    secure: process.env.EMAIL_PORT === '465',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
}

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  try {
    if (!transporter) {
      console.log('📧 Email (dev mode):', {
        to: options.to,
        subject: options.subject,
        preview: options.html.substring(0, 100) + '...',
      });
      return true;
    }

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      ...options,
    });

    return true;
  } catch (error) {
    console.error('❌ Email sending failed:', error);
    return false;
  }
}

// Email templates
export function attendanceAlertEmail(studentName: string, classCode: string, date: string): string {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Attendance Alert</h2>
      <p>Hi ${studentName},</p>
      <p>You were marked <strong>absent</strong> on ${date} in class <strong>${classCode}</strong>.</p>
      <p>If this is a mistake, please contact your teacher or school administration.</p>
      <hr>
      <p style="color: #666; font-size: 12px;">This is an automated message from the Student Management System.</p>
    </div>
  `;
}

export function feeReminderEmail(studentName: string, amount: number, dueDate: string): string {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Fee Payment Reminder</h2>
      <p>Hi ${studentName},</p>
      <p>This is a reminder that your school fee of <strong>₹${amount}</strong> is due on <strong>${dueDate}</strong>.</p>
      <p>Please submit your payment at the school office or through the online portal.</p>
      <hr>
      <p style="color: #666; font-size: 12px;">This is an automated message from the Student Management System.</p>
    </div>
  `;
}

export function examScheduleEmail(studentName: string, examName: string, date: string, time: string): string {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Exam Schedule Notification</h2>
      <p>Hi ${studentName},</p>
      <p>Your exam <strong>${examName}</strong> is scheduled for:</p>
      <p style="font-size: 16px; font-weight: bold;">
        📅 ${date} at ${time}
      </p>
      <p>Please arrive 15 minutes before the exam starts. Bring your roll number and student ID.</p>
      <hr>
      <p style="color: #666; font-size: 12px;">This is an automated message from the Student Management System.</p>
    </div>
  `;
}

export function assignmentNotificationEmail(studentName: string, assignmentTitle: string, dueDate: string): string {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>New Assignment</h2>
      <p>Hi ${studentName},</p>
      <p>A new assignment has been posted: <strong>${assignmentTitle}</strong></p>
      <p>Due date: <strong>${dueDate}</strong></p>
      <p>Please log in to the student portal to view details and submit your work.</p>
      <hr>
      <p style="color: #666; font-size: 12px;">This is an automated message from the Student Management System.</p>
    </div>
  `;
}

export function registrationConfirmationEmail(userName: string, email: string, role: string): string {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Welcome to School Management System</h2>
      <p>Hi ${userName},</p>
      <p>Your account has been successfully created.</p>
      <p><strong>Role:</strong> ${role}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p>You can now log in to access your dashboard and manage your information.</p>
      <hr>
      <p style="color: #666; font-size: 12px;">This is an automated message from the Student Management System.</p>
    </div>
  `;
}
