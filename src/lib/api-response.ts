import { NextResponse } from 'next/server';
import { z } from 'zod';

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: Array<{ field?: string; message: string }>;
}

export function successResponse<T>(data: T, message?: string, status = 200) {
  return NextResponse.json<ApiSuccessResponse<T>>({ success: true, data, ...(message ? { message } : {}) }, { status });
}

export function errorResponse(message: string, status = 400, errors?: Array<{ field?: string; message: string }>) {
  return NextResponse.json<ApiErrorResponse>({ success: false, message, ...(errors ? { errors } : {}) }, { status });
}

export function zodErrorResponse(error: z.ZodError) {
  const errors = error.errors.map((issue) => ({
    field: issue.path.join('.'),
    message: issue.message,
  }));

  return errorResponse('Validation failed', 400, errors);
}
