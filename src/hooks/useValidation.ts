import { z } from 'zod';

/**
 * Custom hook for form validation using Zod schemas
 */
export function useValidation<T extends z.ZodSchema>(schema: T) {
  return async (data: unknown) => {
    try {
      return schema.parse(data);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          const path = err.path.join('.');
          fieldErrors[path] = err.message;
        });
        throw { fieldErrors };
      }
      throw error;
    }
  };
}
