'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { useForm } from '@/hooks/useForm';
import type { FeeFormInputs } from '@/validators';

interface StudentOption {
  id: string;
  name: string;
}

interface FeeFormProps {
  initialData?: Partial<FeeFormInputs>;
  students: StudentOption[];
  isSaving: boolean;
  onSubmit: (values: FeeFormInputs) => Promise<void>;
  onCancel: () => void;
}

const defaultValues: FeeFormInputs = {
  studentId: '',
  amount: 0,
  dueDate: '',
  status: 'PENDING',
};

export function FeeForm({ initialData, students, isSaving, onSubmit, onCancel }: FeeFormProps) {
  const { values, errors, handleChange, handleSubmit, setFieldValue, resetForm } = useForm<FeeFormInputs>(defaultValues);

  useEffect(() => {
    if (initialData) {
      Object.keys(initialData).forEach((k) => {
        const key = k as keyof FeeFormInputs;
        setFieldValue(key, (initialData as any)[key] ?? (defaultValues as any)[key]);
      });
    } else {
      resetForm();
    }
  }, [initialData, resetForm, setFieldValue]);

  useEffect(() => {
    if (!values.studentId && students.length > 0) setFieldValue('studentId', students[0].id);
  }, [students, setFieldValue, values.studentId]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Select name="studentId" label="Student" value={values.studentId} onChange={handleChange} required options={students.map(s => ({ label: s.name, value: s.id }))} error={errors.studentId} />
      <Input name="amount" label="Amount" type="number" value={String(values.amount ?? '')} onChange={handleChange} required error={errors.amount} />
      <Input name="dueDate" label="Due Date" type="date" value={values.dueDate} onChange={handleChange} required error={errors.dueDate} />
      <Select name="status" label="Status" value={values.status} onChange={handleChange} options={[{ label: 'Pending', value: 'PENDING' }, { label: 'Paid', value: 'PAID' }, { label: 'Partial', value: 'PARTIAL' }, { label: 'Overdue', value: 'OVERDUE' }]} />

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={onCancel} className="w-full sm:w-auto">Cancel</Button>
        <Button type="submit" variant="primary" isLoading={isSaving} className="w-full sm:w-auto">{isSaving ? 'Saving...' : 'Save Fee'}</Button>
      </div>
    </form>
  );
}
