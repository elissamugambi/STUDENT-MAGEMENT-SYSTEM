'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { useForm } from '@/hooks/useForm';
import type { ExamFormInputs } from '@/validators';

interface ClassOption { id: string; name: string }
interface SubjectOption { id: string; name: string }

interface ExamFormProps {
  initialData?: Partial<ExamFormInputs>;
  classes: ClassOption[];
  subjects: SubjectOption[];
  isSaving: boolean;
  onSubmit: (values: ExamFormInputs) => Promise<void>;
  onCancel: () => void;
}

const defaultValues: ExamFormInputs = {
  title: '',
  code: '',
  classId: '',
  subjectId: '',
  examDate: '',
  duration: 60,
  totalMarks: 100,
};

export function ExamForm({ initialData, classes, subjects, isSaving, onSubmit, onCancel }: ExamFormProps) {
  const { values, errors, handleChange, handleSubmit, setFieldValue, resetForm } = useForm<ExamFormInputs>(defaultValues);

  useEffect(() => {
    if (initialData) {
      Object.keys(initialData).forEach((k) => {
        const key = k as keyof ExamFormInputs;
        setFieldValue(key, (initialData as any)[key] ?? (defaultValues as any)[key]);
      });
    } else {
      resetForm();
    }
  }, [initialData, resetForm, setFieldValue]);

  useEffect(() => {
    if (!values.subjectId && subjects.length > 0) setFieldValue('subjectId', subjects[0].id);
    if (!values.code && values.title) setFieldValue('code', values.title.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0,6));
  }, [subjects, setFieldValue, values.subjectId, values.title, values.code]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input name="title" label="Title" value={values.title} onChange={handleChange} required error={errors.title} />
      <Input name="code" label="Code" value={values.code} onChange={handleChange} required error={errors.code} />
      <Select name="subjectId" label="Subject" value={values.subjectId} onChange={handleChange} required options={subjects.map(s => ({ label: s.name, value: s.id }))} error={errors.subjectId} />
      <Select name="classId" label="Class" value={(values as any).classId} onChange={handleChange} required options={classes.map(c => ({ label: c.name, value: c.id }))} error={(errors as any).classId} />
      <Input name="examDate" label="Exam Date" type="date" value={values.examDate} onChange={handleChange} required error={errors.examDate} />
      <Input name="duration" label="Duration (minutes)" type="number" value={String(values.duration ?? '')} onChange={handleChange} required error={errors.duration} />
      <Input name="totalMarks" label="Total Marks" type="number" value={String(values.totalMarks ?? '')} onChange={handleChange} required error={errors.totalMarks} />

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={onCancel} className="w-full sm:w-auto">Cancel</Button>
        <Button type="submit" variant="primary" isLoading={isSaving} className="w-full sm:w-auto">{isSaving ? 'Saving...' : 'Schedule Exam'}</Button>
      </div>
    </form>
  );
}
