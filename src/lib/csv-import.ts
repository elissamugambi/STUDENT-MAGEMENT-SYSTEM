import Papa from 'papaparse';
import { z } from 'zod';

// CSV parsing schemas
export const StudentCSVSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().optional(),
  fatherName: z.string().optional(),
  motherName: z.string().optional(),
  dateOfBirth: z.string().optional(),
  classId: z.string().optional(),
  rollNumber: z.string().optional(),
  address: z.string().optional(),
});

export const TeacherCSVSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().optional(),
  specialization: z.string().optional(),
  qualification: z.string().optional(),
  department: z.string().optional(),
  joinDate: z.string().optional(),
});

export type StudentCSVRow = z.infer<typeof StudentCSVSchema>;
export type TeacherCSVRow = z.infer<typeof TeacherCSVSchema>;

export interface CSVParseResult<T> {
  success: boolean;
  data: T[];
  errors: Array<{
    row: number;
    field: string;
    error: string;
  }>;
  totalRows: number;
  validRows: number;
}

export async function parseStudentCSV(file: File): Promise<CSVParseResult<StudentCSVRow>> {
  return new Promise((resolve) => {
    const errors: Array<{ row: number; field: string; error: string }> = [];
    const validData: StudentCSVRow[] = [];

    Papa.parse(file, {
      header: true,
      dynamicTyping: false,
      skipEmptyLines: true,
      complete: (results: any) => {
        let rowNumber = 1;

        results.data.forEach((row: any) => {
          rowNumber++;

          // Skip empty rows
          if (!row.name && !row.email) return;

          try {
            const validatedRow = StudentCSVSchema.parse({
              name: row.name?.trim() || '',
              email: row.email?.trim() || '',
              phone: row.phone?.trim() || '',
              fatherName: row.fatherName?.trim() || '',
              motherName: row.motherName?.trim() || '',
              dateOfBirth: row.dateOfBirth?.trim() || '',
              classId: row.classId?.trim() || '',
              rollNumber: row.rollNumber?.trim() || '',
              address: row.address?.trim() || '',
            });
            validData.push(validatedRow);
          } catch (error: any) {
            if (error instanceof z.ZodError) {
              error.errors.forEach((e) => {
                errors.push({
                  row: rowNumber,
                  field: e.path[0]?.toString() || 'unknown',
                  error: e.message,
                });
              });
            }
          }
        });

        resolve({
          success: errors.length === 0,
          data: validData,
          errors,
          totalRows: results.data.length,
          validRows: validData.length,
        });
      },
      error: (error: any) => {
        resolve({
          success: false,
          data: [],
          errors: [{ row: 0, field: 'file', error: error.message }],
          totalRows: 0,
          validRows: 0,
        });
      },
    });
  });
}

export async function parseTeacherCSV(file: File): Promise<CSVParseResult<TeacherCSVRow>> {
  return new Promise((resolve) => {
    const errors: Array<{ row: number; field: string; error: string }> = [];
    const validData: TeacherCSVRow[] = [];

    Papa.parse(file, {
      header: true,
      dynamicTyping: false,
      skipEmptyLines: true,
      complete: (results: any) => {
        let rowNumber = 1;

        results.data.forEach((row: any) => {
          rowNumber++;

          // Skip empty rows
          if (!row.name && !row.email) return;

          try {
            const validatedRow = TeacherCSVSchema.parse({
              name: row.name?.trim() || '',
              email: row.email?.trim() || '',
              phone: row.phone?.trim() || '',
              specialization: row.specialization?.trim() || '',
              qualification: row.qualification?.trim() || '',
              department: row.department?.trim() || '',
              joinDate: row.joinDate?.trim() || '',
            });
            validData.push(validatedRow);
          } catch (error: any) {
            if (error instanceof z.ZodError) {
              error.errors.forEach((e) => {
                errors.push({
                  row: rowNumber,
                  field: e.path[0]?.toString() || 'unknown',
                  error: e.message,
                });
              });
            }
          }
        });

        resolve({
          success: errors.length === 0,
          data: validData,
          errors,
          totalRows: results.data.length,
          validRows: validData.length,
        });
      },
      error: (error: any) => {
        resolve({
          success: false,
          data: [],
          errors: [{ row: 0, field: 'file', error: error.message }],
          totalRows: 0,
          validRows: 0,
        });
      },
    });
  });
}

// Generate sample CSV templates
export function generateStudentCSVTemplate(): string {
  const headers = ['name', 'email', 'phone', 'fatherName', 'motherName', 'dateOfBirth', 'classId', 'rollNumber', 'address'];
  const sampleRow = ['John Doe', 'john@example.com', '9876543210', 'Mr. Doe', 'Mrs. Doe', '2008-05-15', 'CLASS-001', '001', '123 Main St'];
  
  return [headers, sampleRow].map(row => row.join(',')).join('\n');
}

export function generateTeacherCSVTemplate(): string {
  const headers = ['name', 'email', 'phone', 'specialization', 'qualification', 'department', 'joinDate'];
  const sampleRow = ['Mr. Smith', 'smith@example.com', '9876543210', 'Mathematics', 'B.Sc, B.Ed', 'Science', '2020-06-01'];
  
  return [headers, sampleRow].map(row => row.join(',')).join('\n');
}
