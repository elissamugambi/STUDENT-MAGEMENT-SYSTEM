// Form validation schemas using Zod
import { z } from 'zod';

export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const RegisterSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  role: z.enum(['STUDENT', 'TEACHER', 'SCHOOL_ADMIN']),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const StudentSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  dateOfBirth: z.string(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  address: z.string().optional(),
  classId: z.string(),
  admissionNumber: z.string(),
});

export const TeacherSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  qualification: z.string(),
  specialization: z.string(),
  experience: z.number().min(0),
  salary: z.number().min(0),
  address: z.string().optional(),
});

export const ClassSchema = z.object({
  name: z.string().min(1),
  section: z.string(),
  gradeLevel: z.number(),
  teacherId: z.string(),
  capacity: z.number().min(1),
  roomNumber: z.string().optional(),
});

export const AttendanceSchema = z.object({
  studentId: z.string(),
  status: z.enum(['PRESENT', 'ABSENT', 'LATE', 'EXCUSED']),
  remark: z.string().optional(),
  date: z.string(),
});

export const ExamSchema = z.object({
  title: z.string().min(1),
  code: z.string(),
  subjectId: z.string(),
  examDate: z.string(),
  duration: z.number().min(1),
  totalMarks: z.number().min(1),
});

export const ResultSchema = z.object({
  examId: z.string(),
  studentId: z.string(),
  marks: z.number().min(0),
  grade: z.enum(['A', 'B', 'C', 'D', 'F']),
});

export const FeeSchema = z.object({
  studentId: z.string(),
  amount: z.number().min(0),
  dueDate: z.string(),
  status: z.enum(['PENDING', 'PAID', 'PARTIAL', 'OVERDUE']),
});

// Export types for form usage
export type LoginFormInputs = z.infer<typeof LoginSchema>;
export type RegisterFormInputs = z.infer<typeof RegisterSchema>;
export type StudentFormInputs = z.infer<typeof StudentSchema>;
export type TeacherFormInputs = z.infer<typeof TeacherSchema>;
export type ClassFormInputs = z.infer<typeof ClassSchema>;
export type AttendanceFormInputs = z.infer<typeof AttendanceSchema>;
export type ExamFormInputs = z.infer<typeof ExamSchema>;
export type ResultFormInputs = z.infer<typeof ResultSchema>;
export type FeeFormInputs = z.infer<typeof FeeSchema>;
