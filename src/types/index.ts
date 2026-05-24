// User types
export type UserRole = 'SUPER_ADMIN' | 'SCHOOL_ADMIN' | 'TEACHER' | 'STUDENT' | 'PARENT';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  isActive: boolean;
  emailVerified?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Student {
  id: string;
  userId: string;
  classId: string;
  parentId?: string;
  admissionNumber: string;
  admissionDate: Date;
  dateOfBirth: Date;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  emergencyContact?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Teacher {
  id: string;
  userId: string;
  qualification: string;
  specialization: string;
  experience: number;
  joiningDate: Date;
  salary: number;
  phone?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Class {
  id: string;
  schoolId: string;
  academicYearId: string;
  name: string;
  section: string;
  gradeLevel: number;
  teacherId: string;
  capacity: number;
  roomNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Attendance {
  id: string;
  studentId: string;
  teacherId: string;
  date: Date;
  status: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';
  remark?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Exam {
  id: string;
  schoolId: string;
  classId: string;
  subjectId: string;
  title: string;
  code: string;
  examDate: Date;
  duration: number;
  totalMarks: number;
  status: 'SCHEDULED' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';
  createdAt: Date;
  updatedAt: Date;
}

export interface Result {
  id: string;
  examId: string;
  studentId: string;
  marks: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  gpa: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Fee {
  id: string;
  schoolId: string;
  studentId: string;
  amount: number;
  dueDate: Date;
  paidDate?: Date;
  status: 'PENDING' | 'PAID' | 'PARTIAL' | 'OVERDUE';
  transactionId?: string;
  createdAt: Date;
  updatedAt: Date;
}
