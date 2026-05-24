/**
 * Centralized error handler for API responses
 */
export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export function handleError(error: unknown) {
  if (error instanceof ApiError) {
    return {
      statusCode: error.statusCode,
      message: error.message,
      code: error.code,
    };
  }

  if (error instanceof Error) {
    return {
      statusCode: 500,
      message: error.message,
      code: 'INTERNAL_ERROR',
    };
  }

  return {
    statusCode: 500,
    message: 'An unknown error occurred',
    code: 'UNKNOWN_ERROR',
  };
}

export function createSuccessResponse<T>(data: T, message?: string) {
  return {
    success: true,
    data,
    message,
  };
}

export function createErrorResponse(statusCode: number, message: string, code?: string) {
  return {
    success: false,
    statusCode,
    message,
    code,
  };
}
