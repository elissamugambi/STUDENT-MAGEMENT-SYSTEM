'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { useForm } from '@/hooks/useForm';
import type { StudentFormInputs } from '@/validators';

interface ClassOption {
  id: string;
  name: string;
}

interface StudentFormProps {
  initialData?: Partial<StudentFormInputs>;
  classes: ClassOption[];
  isLoadingClasses?: boolean;
  isSaving: boolean;
  onSubmit: (values: StudentFormInputs) => Promise<void>;
  onCancel: () => void;
}

const defaultFormValues: StudentFormInputs = {
  name: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  gender: 'MALE',
  address: '',
  classId: '',
  admissionNumber: '',
};

export function StudentForm({
  initialData,
  classes,
  isLoadingClasses = false,
  isSaving,
  onSubmit,
  onCancel,
}: StudentFormProps) {
  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    setFieldValue,
    resetForm,
  } = useForm<StudentFormInputs>(defaultFormValues);

  useEffect(() => {
    if (initialData) {
      Object.keys(initialData).forEach((key) => {
        const field = key as keyof StudentFormInputs;
        setFieldValue(field, initialData[field] ?? defaultFormValues[field]);
      });
    } else {
      resetForm();
    }
  }, [initialData, resetForm, setFieldValue]);

  useEffect(() => {
    if (!values.classId && classes.length > 0) {
      setFieldValue('classId', classes[0].id);
    }
  }, [classes, setFieldValue, values.classId]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Input
          name="name"
          label="Student Name"
          value={values.name}
          onChange={handleChange}
          required
          error={errors.name}
        />
        <Input
          name="email"
          label="Email Address"
          type="email"
          value={values.email}
          onChange={handleChange}
          required
          error={errors.email}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Input
          name="admissionNumber"
          label="Admission Number"
          value={values.admissionNumber}
          onChange={handleChange}
          required
          error={errors.admissionNumber}
        />
        <Select
          name="classId"
          label="Class"
          value={values.classId}
          onChange={handleChange}
          required
          options={classes.map((clazz) => ({ label: clazz.name, value: clazz.id }))}
          disabled={classes.length === 0}
          error={errors.classId}
          helper={isLoadingClasses ? 'Loading classes...' : classes.length === 0 ? 'Create a class first to assign students.' : undefined}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Input
          name="dateOfBirth"
          label="Date of Birth"
          type="date"
          value={values.dateOfBirth}
          onChange={handleChange}
          required
          error={errors.dateOfBirth}
        />
        <Select
          name="gender"
          label="Gender"
          value={values.gender}
          onChange={handleChange}
          required
          options={[
            { label: 'Male', value: 'MALE' },
            { label: 'Female', value: 'FEMALE' },
            { label: 'Other', value: 'OTHER' },
          ]}
          error={errors.gender}
        />
      </div>

      <Input
        name="phone"
        label="Phone"
        type="tel"
        value={values.phone}
        onChange={handleChange}
        error={errors.phone}
      />

      <Input
        name="address"
        label="Address"
        value={values.address}
        onChange={handleChange}
        error={errors.address}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={onCancel} className="w-full sm:w-auto">
          Cancel
        </Button>
        <Button type="submit" variant="primary" isLoading={isSaving} className="w-full sm:w-auto">
          {isSaving ? 'Saving...' : 'Save Student'}
        </Button>
      </div>
    </form>
  );
}
