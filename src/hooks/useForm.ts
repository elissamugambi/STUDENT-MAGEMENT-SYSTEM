'use client';

import { useCallback, useState } from 'react';

interface UseFormReturn<T extends Record<string, unknown>> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  isLoading: boolean;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  handleSubmit: (callback: (values: T) => Promise<void>) => (e: React.FormEvent) => Promise<void>;
  setFieldValue: (field: keyof T, value: T[keyof T]) => void;
  resetForm: () => void;
}

export function useForm<T extends Record<string, unknown>>(
  initialValues: T
): UseFormReturn<T> {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = useCallback((
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  }, []);

  const handleSubmit = useCallback(
    (callback: (values: T) => Promise<void>) => async (e: React.FormEvent) => {
      e.preventDefault();
      setIsLoading(true);
      try {
        await callback(values);
      } catch (error: unknown) {
        const fieldErrors = error && typeof error === 'object' && 'fieldErrors' in error ? (error.fieldErrors as Partial<Record<keyof T, string>>) : {};
        setErrors(fieldErrors);
      } finally {
        setIsLoading(false);
      }
    },
    [values]
  );

  const setFieldValue = useCallback((field: keyof T, value: T[keyof T]) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
  }, [initialValues]);

  return {
    values,
    errors,
    isLoading,
    handleChange,
    handleSubmit,
    setFieldValue,
    resetForm,
  };
}
