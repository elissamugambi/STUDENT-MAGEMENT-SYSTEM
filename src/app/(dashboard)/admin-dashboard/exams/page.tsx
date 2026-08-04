'use client';

import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { DataTable } from '@/components/dashboard/data-table';
import { Modal } from '@/components/ui/modal';
import { FeedbackBanner } from '@/components/ui/feedback-banner';
import { PageHeader } from '@/components/common/page-header';
import { Plus, Search } from 'lucide-react';
import { apiClient } from '@/lib/api-client';
import { ExamForm } from '@/components/dashboard/exam-form';

interface ExamRow {
  id: string;
  title: string;
  code: string;
  subject: string;
  className: string;
  date: string;
  totalMarks: string;
  status: string;
}

export default function ExamsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [examsData, setExamsData] = useState<ExamRow[]>([]);
  const [classes, setClasses] = useState<{ id: string; name: string }[]>([]);
  const [subjects, setSubjects] = useState<{ id: string; name: string }[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    void fetchExams();
    void fetchLookups();
  }, []);

  const fetchExams = async () => {
    try {
      const result = await apiClient.getExams();
      const data = result.data ?? [];
      setExamsData(
        data.map((exam: any) => ({
          id: exam.id,
          title: exam.title,
          code: exam.code,
          subject: exam.subject?.name ?? '—',
          className: exam.class?.name ?? '—',
          date: exam.examDate?.split('T')[0] ?? '—',
          totalMarks: `${exam.totalMarks ?? 0}`,
          status: exam.status ?? 'SCHEDULED',
        }))
      );
    } catch (error) {
      console.error('Failed to load exams', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLookups = async () => {
    try {
      const [classesResult, subjectsResult] = await Promise.all([apiClient.getClasses(), apiClient.getSubjects()]);
      setClasses((classesResult.data ?? []).map((item: any) => ({ id: item.id, name: item.name })));
      setSubjects((subjectsResult.data ?? []).map((item: any) => ({ id: item.id, name: item.name })));
    } catch (error) {
      console.error('Failed to load lookup data', error);
    }
  };

  const filteredExams = useMemo(
    () => examsData.filter((exam) => [exam.title, exam.subject, exam.className].join(' ').toLowerCase().includes(searchQuery.toLowerCase())),
    [examsData, searchQuery]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Exams & Results"
        description="Manage exams, marks, and results from one streamlined view."
        action={
          <Button className="flex items-center gap-2" onClick={() => setIsModalOpen(true)} disabled={classes.length === 0 || subjects.length === 0} title={classes.length === 0 || subjects.length === 0 ? 'Create classes and subjects before scheduling exams' : undefined}>
            <Plus size={18} />Schedule Exam
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Scheduled</p>
            <p className="text-3xl font-bold text-primary-600">{examsData.filter((exam) => exam.status === 'SCHEDULED').length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Ongoing</p>
            <p className="text-3xl font-bold text-warning-600">{examsData.filter((exam) => exam.status === 'ONGOING').length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Completed</p>
            <p className="text-3xl font-bold text-accent-600">{examsData.filter((exam) => exam.status === 'COMPLETED').length}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2">
            <Search size={20} className="text-slate-400" />
            <Input type="text" aria-label="Search exams" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="bg-slate-100/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 placeholder-slate-600 dark:placeholder-slate-400" />
          </div>
        </CardContent>
      </Card>

      {successMessage ? <FeedbackBanner type="success" message={successMessage} onDismiss={() => setSuccessMessage('')} /> : null}
      {errorMessage ? <FeedbackBanner type="error" message={errorMessage} onDismiss={() => setErrorMessage('')} /> : null}

      {loading ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">Loading exams…</div>
      ) : (
        <DataTable title="All Exams" columns={[{ header: 'Title', accessor: 'title' }, { header: 'Code', accessor: 'code' }, { header: 'Subject', accessor: 'subject' }, { header: 'Class', accessor: 'className' }, { header: 'Date', accessor: 'date' }, { header: 'Total Marks', accessor: 'totalMarks' }, { header: 'Status', accessor: 'status' }]} data={filteredExams} />
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Schedule Exam">
        <ExamForm
          classes={classes}
          subjects={subjects}
          isSaving={isSaving}
          onSubmit={async (values) => {
            setIsSaving(true);
            setErrorMessage('');
            try {
              const response = await apiClient.createExam(values);
              const exam = response.data;
              setExamsData((current) => [
                {
                  id: exam.id,
                  title: exam.title,
                  code: exam.code,
                  subject: exam.subject?.name ?? '—',
                  className: exam.class?.name ?? '—',
                  date: exam.examDate?.split('T')[0] ?? '—',
                  totalMarks: `${exam.totalMarks ?? 0}`,
                  status: exam.status ?? 'SCHEDULED',
                },
                ...current,
              ]);
              setSuccessMessage('Exam scheduled successfully.');
              setIsModalOpen(false);
            } catch (error: any) {
              console.error('Schedule exam failed', error);
              setErrorMessage(error?.response?.data?.message || 'Unable to schedule exam.');
            } finally {
              setIsSaving(false);
            }
          }}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
