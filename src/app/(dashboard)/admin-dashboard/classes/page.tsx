'use client';

import { useEffect, useMemo, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { DataTable } from '@/components/dashboard/data-table';
import { Select } from '@/components/ui/select';
import { Plus, Search, Edit3, Trash2 } from 'lucide-react';
import { apiClient } from '@/lib/api-client';
import { PageHeader } from '@/components/common/page-header';
import { FeedbackBanner } from '@/components/ui/feedback-banner';

interface ClassRow {
  id: string;
  name: string;
  section: string;
  teacher: string;
  teacherId: string;
  students: string;
  capacity: string;
  gradeLevel: number;
  roomNumber?: string;
}

interface ClassFormState {
  name: string;
  section: string;
  gradeLevel: number;
  teacherId: string;
  capacity: number;
  roomNumber: string;
}

const emptyForm = (): ClassFormState => ({
  name: '',
  section: '',
  gradeLevel: 1,
  teacherId: '',
  capacity: 40,
  roomNumber: '',
});

export default function ClassesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [classes, setClasses] = useState<ClassRow[]>([]);
  const [teachers, setTeachers] = useState<{ id: string; name: string }[]>([]);
  const [isLoadingTeachers, setIsLoadingTeachers] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<ClassRow | null>(null);
  const [formData, setFormData] = useState<ClassFormState>(emptyForm());
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [formErrors, setFormErrors] = useState<string[]>([]);

  useEffect(() => {
    void fetchClasses();
    void fetchTeachers();
  }, []);

  const fetchClasses = async () => {
    try {
      const result = await apiClient.getClasses();
      const classData = result.data ?? [];
      setClasses(
        classData.map((item: any) => ({
          id: item.id,
          name: item.name,
          section: item.section,
          teacher: item.teacher?.user?.name ?? 'Unassigned',
          teacherId: item.teacher?.id ?? '',
          students: `${item.students?.length ?? 0}`,
          capacity: `${item.capacity ?? 0}`,
          gradeLevel: item.gradeLevel ?? 1,
          roomNumber: item.roomNumber ?? '',
        }))
      );
    } catch (error) {
      console.error('Failed to load classes', error);
    }
  };

  const fetchTeachers = async () => {
    setIsLoadingTeachers(true);
    try {
      const result = await apiClient.getTeachers();
      const teacherData = result.data ?? [];
      setTeachers(teacherData.map((teacher: any) => ({ id: teacher.id, name: teacher.user?.name ?? '' })));
    } catch (error: any) {
      console.error('Failed to load teachers', error);
      setErrorMessage(error?.response?.data?.message || 'Unable to load teacher list.');
    } finally {
      setIsLoadingTeachers(false);
    }
  };

  const filteredClasses = useMemo(
    () =>
      classes.filter((cls) => [cls.name, cls.section, cls.teacher].join(' ').toLowerCase().includes(searchQuery.toLowerCase())),
    [searchQuery, classes]
  );

  const addClassDisabled = !isLoadingTeachers && teachers.length === 0;

  const openAddModal = () => {
    if (addClassDisabled) {
      setErrorMessage('No teachers are available. Please add a teacher first.');
      return;
    }

    setSelectedClass(null);
    setErrorMessage('');
    setSuccessMessage('');
    setFormErrors([]);
    setFormData({
      ...emptyForm(),
      teacherId: teachers.length > 0 ? teachers[0].id : '',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item: ClassRow) => {
    setSelectedClass(item);
    setErrorMessage('');
    setSuccessMessage('');
    setFormErrors([]);
    setFormData({
      name: item.name,
      section: item.section,
      gradeLevel: item.gradeLevel,
      teacherId: item.teacherId,
      capacity: Number(item.capacity),
      roomNumber: item.roomNumber ?? '',
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedClass(null);
    setIsModalOpen(false);
  };

  const validateForm = (data: ClassFormState) => {
    const errors: string[] = [];

    if (!data.name.trim()) errors.push('Class name is required.');
    if (!data.section.trim()) errors.push('Section is required.');
    if (!Number.isInteger(data.gradeLevel) || data.gradeLevel < 1) errors.push('Grade level must be a positive whole number.');
    if (!data.teacherId.trim()) errors.push('A teacher must be selected.');
    if (!Number.isInteger(data.capacity) || data.capacity < 1) errors.push('Capacity must be a positive whole number.');

    return errors;
  };

  const handleSaveClass = async () => {
    const errors = validateForm(formData);
    if (errors.length > 0) {
      setFormErrors(errors);
      setErrorMessage('Please fix the highlighted fields.');
      return;
    }

    setIsSaving(true);
    setErrorMessage('');
    setSuccessMessage('');
    setFormErrors([]);

    try {
      if (selectedClass) {
        const response = await apiClient.updateClass(selectedClass.id, {
          ...formData,
          gradeLevel: Number(formData.gradeLevel),
          capacity: Number(formData.capacity),
        });
        const updatedClass = response.data;
        setClasses((current) =>
          current.map((item) =>
            item.id === updatedClass.id
              ? {
                  id: updatedClass.id,
                  name: updatedClass.name,
                  section: updatedClass.section,
                  teacher: updatedClass.teacher?.user?.name ?? 'Unassigned',
                  teacherId: updatedClass.teacher?.id ?? '',
                  students: `${updatedClass.students?.length ?? 0}`,
                  capacity: `${updatedClass.capacity ?? 0}`,
                  gradeLevel: updatedClass.gradeLevel,
                  roomNumber: updatedClass.roomNumber ?? '',
                }
              : item
          )
        );
      } else {
        const response = await apiClient.createClass({
          ...formData,
          gradeLevel: Number(formData.gradeLevel),
          capacity: Number(formData.capacity),
        });
        const createdClass = response.data;
        setClasses((current) => [
          {
            id: createdClass.id,
            name: createdClass.name,
            section: createdClass.section,
            teacher: createdClass.teacher?.user?.name ?? 'Unassigned',
            teacherId: createdClass.teacher?.id ?? '',
            students: `${createdClass.students?.length ?? 0}`,
            capacity: `${createdClass.capacity ?? 0}`,
            gradeLevel: createdClass.gradeLevel,
            roomNumber: createdClass.roomNumber ?? '',
          },
          ...current,
        ]);
      }

      setSuccessMessage(selectedClass ? 'Class updated successfully.' : 'Class created successfully.');
      closeModal();
    } catch (error: any) {
      console.error('Save class failed', error);
      setErrorMessage(error?.response?.data?.message || 'Unable to save class.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteClass = async (id: string) => {
    const confirmed = window.confirm('Delete this class?');
    if (!confirmed) return;

    try {
      await apiClient.deleteClass(id);
      setClasses((current) => current.filter((item) => item.id !== id));
      setSuccessMessage('Class removed successfully.');
    } catch (error) {
      console.error('Delete class failed', error);
      setErrorMessage('Unable to remove class.');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Classes"
        description="Manage all classes in the system."
        action={
          <Button
            className="flex items-center gap-2"
            onClick={openAddModal}
            disabled={addClassDisabled}
            title={addClassDisabled ? 'Add a teacher before creating a class' : undefined}
          >
            <Plus size={18} />Add Class
          </Button>
        }
      />

      {successMessage ? <FeedbackBanner type="success" message={successMessage} onDismiss={() => setSuccessMessage('')} /> : null}

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2">
            <Search size={20} className="text-slate-400" />
            <Input
              type="text"
              aria-label="Search classes"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-100/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 placeholder-slate-600 dark:placeholder-slate-400"
            />
          </div>
        </CardContent>
      </Card>

      <DataTable
        title="All Classes"
        columns={[
          { header: 'Name', accessor: 'name' },
          { header: 'Section', accessor: 'section' },
          { header: 'Teacher', accessor: 'teacher' },
          { header: 'Students', accessor: 'students' },
          { header: 'Capacity', accessor: 'capacity' },
        ]}
        data={filteredClasses}
        rowActions={(row) => (
          <>
            <Button variant="secondary" size="sm" className="min-w-[80px]" onClick={() => openEditModal(row)}>
              <Edit3 size={14} />Edit
            </Button>
            <Button variant="danger" size="sm" className="min-w-[80px]" onClick={() => handleDeleteClass(row.id)}>
              <Trash2 size={14} />Delete
            </Button>
          </>
        )}
      />

      <Modal isOpen={isModalOpen} onClose={closeModal} title={selectedClass ? 'Edit Class' : 'Add Class'}>
        {errorMessage ? <FeedbackBanner type="error" message={errorMessage} /> : null}
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Name" value={formData.name} onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))} />
            <Input label="Section" value={formData.section} onChange={(event) => setFormData((current) => ({ ...current, section: event.target.value }))} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Grade Level" type="number" value={formData.gradeLevel} onChange={(event) => setFormData((current) => ({ ...current, gradeLevel: Number(event.target.value) }))} />
            <Input label="Capacity" type="number" value={formData.capacity} onChange={(event) => setFormData((current) => ({ ...current, capacity: Number(event.target.value) }))} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Select
              name="teacherId"
              label="Teacher"
              value={formData.teacherId}
              onChange={(event) => setFormData((current) => ({ ...current, teacherId: event.target.value }))}
              options={teachers.map((teacher) => ({ label: teacher.name, value: teacher.id }))}
              required
              disabled={teachers.length === 0}
              helper={isLoadingTeachers ? 'Loading teachers...' : teachers.length === 0 ? 'Add a teacher before creating a class.' : undefined}
            />
            <Input label="Room Number" value={formData.roomNumber} onChange={(event) => setFormData((current) => ({ ...current, roomNumber: event.target.value }))} />
          </div>
          {formErrors.length > 0 ? (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-700/40 dark:bg-red-950/20 dark:text-red-200">
              <p className="font-semibold">Please fix the following:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {formErrors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={closeModal}>Cancel</Button>
            <Button onClick={handleSaveClass} disabled={isSaving}>{isSaving ? 'Saving…' : 'Save'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
