'use client';

import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { DataTable } from '@/components/dashboard/data-table';
import { StudentForm } from '@/components/dashboard/student-form';
import { FeedbackBanner } from '@/components/ui/feedback-banner';
import { PageHeader } from '@/components/common/page-header';
import { Plus, Search, Edit3, Trash2 } from 'lucide-react';
import { apiClient } from '@/lib/api-client';
import type { StudentFormInputs } from '@/validators';

interface StudentRow {
  id: string;
  name: string;
  email: string;
  admissionNumber: string;
  classId: string;
  className: string;
  status: string;
  phone?: string;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  address?: string;
  dateOfBirth?: string;
}

interface ClassOption {
  id: string;
  name: string;
}

const initialStudentForm: StudentFormInputs = {
  name: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  gender: 'MALE',
  address: '',
  classId: '',
  admissionNumber: '',
};

export default function StudentsPage() {
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [classes, setClasses] = useState<ClassOption[]>([]);
  const [isLoadingClasses, setIsLoadingClasses] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<StudentRow | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchClasses();
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const result = await apiClient.getStudents();
      const studentData = result.data ?? [];

      setStudents(
        studentData.map((student: any) => ({
          id: student.id,
          name: student.user?.name ?? '',
          email: student.user?.email ?? '',
          admissionNumber: student.admissionNumber,
          classId: student.classId,
          className: student.class?.name ?? 'Unassigned',
          status: 'Active',
          phone: student.phone ?? '',
          gender: student.gender ?? 'MALE',
          address: student.address ?? '',
          dateOfBirth: student.dateOfBirth ? student.dateOfBirth.split('T')[0] : '',
        }))
      );
    } catch (error) {
      console.error('Failed to load students', error);
    }
  };

  const fetchClasses = async () => {
    setIsLoadingClasses(true);
    try {
      const result = await apiClient.getClasses();
      const classData = result.data ?? [];
      setClasses(classData.map((clazz: any) => ({ id: clazz.id, name: clazz.name })));
    } catch (error) {
      console.error('Failed to load classes', error);
    } finally {
      setIsLoadingClasses(false);
    }
  };

  const filteredStudents = useMemo(
    () =>
      students.filter((student) =>
        [student.name, student.email, student.admissionNumber, student.className]
          .join(' ')
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      ),
    [searchQuery, students]
  );

  const addStudentDisabled = !isLoadingClasses && classes.length === 0;

  const openAddModal = () => {
    if (addStudentDisabled) {
      setErrorMessage('No classes are available. Please add a class before creating a student.');
      return;
    }

    setSelectedStudent(null);
    setErrorMessage('');
    setSuccessMessage('');
    setIsModalOpen(true);
  };

  const openEditModal = (student: StudentRow) => {
    setSelectedStudent(student);
    setErrorMessage('');
    setSuccessMessage('');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedStudent(null);
    setIsModalOpen(false);
  };

  const handleSaveStudent = async (values: StudentFormInputs) => {
    setIsSaving(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      if (selectedStudent) {
        const response = await apiClient.updateStudent(selectedStudent.id, values);
        const updatedStudent = response.data;

        setStudents((current) =>
          current.map((student) =>
            student.id === updatedStudent.id
              ? {
                  id: updatedStudent.id,
                  name: updatedStudent.user?.name ?? '',
                  email: updatedStudent.user?.email ?? '',
                  admissionNumber: updatedStudent.admissionNumber,
                  classId: updatedStudent.classId,
                  className: updatedStudent.class?.name ?? 'Unassigned',
                  status: 'Active',
                  phone: updatedStudent.phone ?? '',
                  gender: updatedStudent.gender ?? 'MALE',
                  address: updatedStudent.address ?? '',
                  dateOfBirth: updatedStudent.dateOfBirth ? updatedStudent.dateOfBirth.split('T')[0] : '',
                }
              : student
          )
        );
      } else {
        const response = await apiClient.createStudent(values);
        const createdStudent = response.data;

        setStudents((current) => [
          {
            id: createdStudent.id,
            name: createdStudent.user?.name ?? '',
            email: createdStudent.user?.email ?? '',
            admissionNumber: createdStudent.admissionNumber,
            classId: createdStudent.classId,
            className: createdStudent.class?.name ?? 'Unassigned',
            status: 'Active',
            phone: createdStudent.phone ?? '',
            gender: createdStudent.gender ?? 'MALE',
            address: createdStudent.address ?? '',
            dateOfBirth: createdStudent.dateOfBirth ? createdStudent.dateOfBirth.split('T')[0] : '',
          },
          ...current,
        ]);
      }

      setSuccessMessage(selectedStudent ? 'Student updated successfully.' : 'Student created successfully.');
      closeModal();
    } catch (error: any) {
      console.error('Save student failed', error);
      setErrorMessage(error?.response?.data?.message || 'Unable to save student.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteStudent = async (id: string) => {
    const confirmed = window.confirm('Delete this student record? This action cannot be undone.');
    if (!confirmed) return;

    try {
      await apiClient.deleteStudent(id);
      setStudents((current) => current.filter((student) => student.id !== id));
      setSuccessMessage('Student removed successfully.');
    } catch (error) {
      console.error('Delete student failed', error);
      setErrorMessage('Unable to remove student.');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Students"
        description="Manage student records, edit details, and keep the roster up to date."
        action={
          <Button
            variant="primary"
            className="w-full md:w-auto flex items-center justify-center gap-2"
            onClick={openAddModal}
            disabled={addStudentDisabled}
            title={addStudentDisabled ? 'Add a class before creating a student' : undefined}
          >
            <Plus size={18} />
            Add Student
          </Button>
        }
      />

      {successMessage ? <FeedbackBanner type="success" message={successMessage} onDismiss={() => setSuccessMessage('')} /> : null}

      <Card>
        <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 px-4 py-3 w-full md:max-w-md">
            <Search size={20} className="text-slate-400" />
            <Input
              type="text"
              aria-label="Search students"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-100/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 placeholder-slate-600 dark:placeholder-slate-400"
            />
          </div>
        </CardContent>
      </Card>

      <DataTable
        title="All Students"
        columns={[
          { header: 'Name', accessor: 'name' },
          { header: 'Email', accessor: 'email' },
          { header: 'Admission #', accessor: 'admissionNumber' },
          { header: 'Class', accessor: 'className' },
          { header: 'Status', accessor: 'status' },
        ]}
        data={filteredStudents}
        rowActions={(row) => (
          <>
            <Button variant="secondary" size="sm" className="min-w-[80px]" onClick={() => openEditModal(row)}>
              <Edit3 size={14} />
              Edit
            </Button>
            <Button variant="danger" size="sm" className="min-w-[80px]" onClick={() => handleDeleteStudent(row.id)}>
              <Trash2 size={14} />
              Delete
            </Button>
          </>
        )}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={selectedStudent ? 'Edit Student' : 'Add Student'}
      >
        {errorMessage ? <FeedbackBanner type="error" message={errorMessage} /> : null}
        <StudentForm
          initialData={selectedStudent ?? initialStudentForm}
          classes={classes}
          isLoadingClasses={isLoadingClasses}
          onCancel={closeModal}
          onSubmit={handleSaveStudent}
          isSaving={isSaving}
        />
      </Modal>
    </div>
  );
}
