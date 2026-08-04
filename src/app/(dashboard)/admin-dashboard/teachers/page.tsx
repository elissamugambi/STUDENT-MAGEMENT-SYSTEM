'use client';

import { useEffect, useMemo, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { DataTable } from '@/components/dashboard/data-table';
import { Plus, Search, Edit3, Trash2 } from 'lucide-react';
import { apiClient } from '@/lib/api-client';
import { PageHeader } from '@/components/common/page-header';
import { FeedbackBanner } from '@/components/ui/feedback-banner';
import { useAuthStore } from '@/store';
import { AuthGuard } from '@/components/common/auth-guard';
import { UserRole } from '@/types';

interface TeacherRow {
  id: string;
  name: string;
  email: string;
  qualification: string;
  specialization: string;
  experience: number;
  salary: number;
  status: string;
}

interface TeacherFormState {
  name: string;
  email: string;
  phone: string;
  qualification: string;
  specialization: string;
  experience: number;
  salary: number;
  address: string;
}

const emptyForm = (): TeacherFormState => ({
  name: '',
  email: '',
  phone: '',
  qualification: '',
  specialization: '',
  experience: 0,
  salary: 0,
  address: '',
});

const adminRoles: UserRole[] = ['SUPER_ADMIN', 'SCHOOL_ADMIN'];

export default function TeachersPage() {
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === 'SUPER_ADMIN' || user?.role === 'SCHOOL_ADMIN';
  const [searchQuery, setSearchQuery] = useState('');
  const [teachers, setTeachers] = useState<TeacherRow[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherRow | null>(null);
  const [formData, setFormData] = useState<TeacherFormState>(emptyForm());
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const validateTeacherForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      setErrorMessage('Name is required.');
      return false;
    }
    if (!formData.email.trim()) {
      setErrorMessage('Email is required.');
      return false;
    }
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Please enter a valid email address.');
      return false;
    }
    if (!formData.qualification.trim()) {
      setErrorMessage('Qualification is required.');
      return false;
    }
    if (!formData.specialization.trim()) {
      setErrorMessage('Specialization is required.');
      return false;
    }
    if (Number.isNaN(formData.experience) || formData.experience < 0) {
      setErrorMessage('Experience must be a valid non-negative number.');
      return false;
    }
    if (Number.isNaN(formData.salary) || formData.salary < 0) {
      setErrorMessage('Salary must be a valid non-negative number.');
      return false;
    }
    return true;
  };

  useEffect(() => {
    void fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const result = await apiClient.getTeachers();
      const teacherData = result.data ?? [];
      setTeachers(
        teacherData.map((teacher: any) => ({
          id: teacher.id,
          name: teacher.user?.name ?? '',
          email: teacher.user?.email ?? '',
          qualification: teacher.qualification ?? '',
          specialization: teacher.specialization ?? '',
          experience: teacher.experience ?? 0,
          salary: teacher.salary ?? 0,
          status: 'Active',
        }))
      );
    } catch (error) {
      console.error('Failed to load teachers', error);
    }
  };

  const filteredTeachers = useMemo(
    () =>
      teachers.filter((teacher) =>
        [teacher.name, teacher.email, teacher.specialization, teacher.qualification]
          .join(' ')
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      ),
    [searchQuery, teachers]
  );

  const openAddModal = () => {
    if (!isAdmin) {
      setErrorMessage('Only school or super admins can add teachers.');
      return;
    }

    setSelectedTeacher(null);
    setFormData(emptyForm());
    setErrorMessage('');
    setSuccessMessage('');
    setIsModalOpen(true);
  };

  const openEditModal = (teacher: TeacherRow) => {
    setSelectedTeacher(teacher);
    setErrorMessage('');
    setSuccessMessage('');
    setFormData({
      name: teacher.name,
      email: teacher.email,
      phone: '',
      qualification: teacher.qualification,
      specialization: teacher.specialization,
      experience: teacher.experience,
      salary: teacher.salary,
      address: '',
    });
    setErrorMessage('');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedTeacher(null);
    setIsModalOpen(false);
  };

  const handleSaveTeacher = async () => {
    setIsSaving(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      if (!validateTeacherForm()) {
        setIsSaving(false);
        return;
      }

      if (selectedTeacher) {
        const response = await apiClient.updateTeacher(selectedTeacher.id, {
          ...formData,
          experience: Number(formData.experience),
          salary: Number(formData.salary),
        });
        const updatedTeacher = response.data;
        setTeachers((current) =>
          current.map((teacher) =>
            teacher.id === updatedTeacher.id
              ? {
                  id: updatedTeacher.id,
                  name: updatedTeacher.user?.name ?? '',
                  email: updatedTeacher.user?.email ?? '',
                  qualification: updatedTeacher.qualification ?? '',
                  specialization: updatedTeacher.specialization ?? '',
                  experience: updatedTeacher.experience ?? 0,
                  salary: updatedTeacher.salary ?? 0,
                  status: 'Active',
                }
              : teacher
          )
        );
      } else {
        const response = await apiClient.createTeacher({
          ...formData,
          experience: Number(formData.experience),
          salary: Number(formData.salary),
        });
        const createdTeacher = response.data;
        setTeachers((current) => [
          {
            id: createdTeacher.id,
            name: createdTeacher.user?.name ?? '',
            email: createdTeacher.user?.email ?? '',
            qualification: createdTeacher.qualification ?? '',
            specialization: createdTeacher.specialization ?? '',
            experience: createdTeacher.experience ?? 0,
            salary: createdTeacher.salary ?? 0,
            status: 'Active',
          },
          ...current,
        ]);
      }

      setSuccessMessage(selectedTeacher ? 'Teacher updated successfully.' : 'Teacher created successfully.');
      closeModal();
    } catch (error: any) {
      console.error('Save teacher failed', error);
      const status = error?.response?.status;
      const apiMessage = error?.response?.data?.message;
      const validationErrors = error?.response?.data?.errors;

      if (validationErrors && Array.isArray(validationErrors)) {
        setErrorMessage(validationErrors.map((err: any) => err.message).join(' '));
      } else if (status === 409) {
        setErrorMessage(apiMessage || 'A teacher already exists with this email address.');
      } else if (status === 403) {
        setErrorMessage(apiMessage || 'Forbidden: you do not have permission to perform this action.');
      } else if (status === 401) {
        setErrorMessage('Unauthorized: please sign in again.');
      } else {
        setErrorMessage(apiMessage || 'Unable to save teacher.');
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteTeacher = async (id: string) => {
    const confirmed = window.confirm('Delete this teacher record?');
    if (!confirmed) return;

    try {
      await apiClient.deleteTeacher(id);
      setTeachers((current) => current.filter((teacher) => teacher.id !== id));
      setSuccessMessage('Teacher removed successfully.');
    } catch (error) {
      console.error('Delete teacher failed', error);
      setErrorMessage('Unable to remove teacher.');
    }
  };

  return (
    <AuthGuard allowedRoles={adminRoles}>
      <div className="space-y-6">
      <PageHeader
        title="Teachers"
        description="Manage all teachers in the system."
        action={isAdmin ? (
          <Button className="flex items-center gap-2" onClick={openAddModal}>
            <Plus size={18} />Add Teacher
          </Button>
        ) : null}
      />

      {successMessage ? <FeedbackBanner type="success" message={successMessage} onDismiss={() => setSuccessMessage('')} /> : null}

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2">
            <Search size={20} className="text-slate-400" />
            <Input
              type="text"
              aria-label="Search teachers"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-100/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 placeholder-slate-600 dark:placeholder-slate-400"
            />
          </div>
        </CardContent>
      </Card>

      <DataTable
        title="All Teachers"
        columns={[
          { header: 'Name', accessor: 'name' },
          { header: 'Email', accessor: 'email' },
          { header: 'Specialization', accessor: 'specialization' },
          { header: 'Qualification', accessor: 'qualification' },
          { header: 'Status', accessor: 'status' },
        ]}
        data={filteredTeachers}
        rowActions={(row) =>
          isAdmin ? (
            <>
              <Button variant="secondary" size="sm" className="min-w-[80px]" onClick={() => openEditModal(row)}>
                <Edit3 size={14} />Edit
              </Button>
              <Button variant="danger" size="sm" className="min-w-[80px]" onClick={() => handleDeleteTeacher(row.id)}>
                <Trash2 size={14} />Delete
              </Button>
            </>
          ) : null
        }
      />

      <Modal isOpen={isModalOpen} onClose={closeModal} title={selectedTeacher ? 'Edit Teacher' : 'Add Teacher'}>
        {errorMessage ? <FeedbackBanner type="error" message={errorMessage} /> : null}
        <div className="space-y-4">
          <Input
            label="Name"
            value={formData.name}
            onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
            required
          />
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
            required
          />
          <Input
            label="Phone"
            value={formData.phone}
            onChange={(event) => setFormData((current) => ({ ...current, phone: event.target.value }))}
          />
          <Input
            label="Qualification"
            value={formData.qualification}
            onChange={(event) => setFormData((current) => ({ ...current, qualification: event.target.value }))}
            required
          />
          <Input
            label="Specialization"
            value={formData.specialization}
            onChange={(event) => setFormData((current) => ({ ...current, specialization: event.target.value }))}
            required
          />
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Experience (years)"
              type="number"
              min={0}
              value={formData.experience}
              onChange={(event) => setFormData((current) => ({ ...current, experience: Number(event.target.value) }))}
              required
            />
            <Input
              label="Salary"
              type="number"
              min={0}
              value={formData.salary}
              onChange={(event) => setFormData((current) => ({ ...current, salary: Number(event.target.value) }))}
              required
            />
          </div>
          <Input
            label="Address"
            value={formData.address}
            onChange={(event) => setFormData((current) => ({ ...current, address: event.target.value }))}
          />
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={closeModal}>Cancel</Button>
            <Button onClick={handleSaveTeacher} disabled={isSaving}>{isSaving ? 'Saving…' : 'Save'}</Button>
          </div>
        </div>
      </Modal>
    </div>
    </AuthGuard>
  );
}
