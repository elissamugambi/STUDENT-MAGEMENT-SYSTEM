'use client';

import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { DataTable } from '@/components/dashboard/data-table';
import { Modal } from '@/components/ui/modal';
import { FeedbackBanner } from '@/components/ui/feedback-banner';
import { PageHeader } from '@/components/common/page-header';
import { Plus, Search } from 'lucide-react';
import { apiClient } from '@/lib/api-client';
import { FeeForm } from '@/components/dashboard/fee-form';

interface FeeRow {
  id: string;
  studentName: string;
  admissionNumber: string;
  className: string;
  amount: string;
  dueDate: string;
  status: string;
}

export default function FeesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [feesData, setFeesData] = useState<FeeRow[]>([]);
  const [students, setStudents] = useState<{ id: string; name: string }[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void fetchFees();
    void fetchStudents();
  }, []);

  const fetchFees = async () => {
    try {
      const result = await apiClient.getFees();
      const data = result.data ?? [];
      setFeesData(
        data.map((fee: any) => ({
          id: fee.id,
          studentName: fee.student?.user?.name ?? 'Unknown student',
          admissionNumber: fee.student?.admissionNumber ?? '—',
          className: fee.student?.class?.name ?? '—',
          amount: `$${Number(fee.amount ?? 0).toLocaleString()}`,
          dueDate: fee.dueDate?.split('T')[0] ?? '—',
          status: fee.status,
        }))
      );
    } catch (error) {
      console.error('Failed to load fees', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const result = await apiClient.getStudents();
      const data = result.data ?? [];
      setStudents(data.map((student: any) => ({ id: student.id, name: student.user?.name ?? student.admissionNumber ?? 'Unknown' })));
    } catch (error) {
      console.error('Failed to load students', error);
    }
  };

  const filteredFees = useMemo(() =>
    feesData.filter((fee) => {
      const matchesSearch = fee.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || fee.admissionNumber.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || fee.status.toLowerCase() === statusFilter;
      return matchesSearch && matchesStatus;
    }),
    [feesData, searchQuery, statusFilter]
  );

  const stats = {
    total: feesData.length,
    paid: feesData.filter((f) => f.status === 'PAID').length,
    pending: feesData.filter((f) => f.status === 'PENDING').length,
    overdue: feesData.filter((f) => f.status === 'OVERDUE').length,
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fees Management"
        description="Track fee status and stay on top of student balances."
        action={
          <Button className="flex items-center gap-2" onClick={() => setIsModalOpen(true)} disabled={students.length === 0} title={students.length === 0 ? 'Create a student before adding fees' : undefined}>
            <Plus size={18} />Add Fee
          </Button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Total</p>
            <p className="text-2xl font-bold text-primary-600">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Paid</p>
            <p className="text-2xl font-bold text-accent-600">{stats.paid}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Pending</p>
            <p className="text-2xl font-bold text-warning-600">{stats.pending}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Overdue</p>
            <p className="text-2xl font-bold text-danger-600">{stats.overdue}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Search size={20} className="text-slate-400" />
              <Input type="text" aria-label="Search fees" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="bg-slate-100/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 placeholder-slate-600 dark:placeholder-slate-400" />
            </div>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} options={[{ label: 'All Status', value: 'all' }, { label: 'Paid', value: 'paid' }, { label: 'Pending', value: 'pending' }, { label: 'Overdue', value: 'overdue' }]} />
          </div>
        </CardContent>
      </Card>

      {successMessage ? <FeedbackBanner type="success" message={successMessage} onDismiss={() => setSuccessMessage('')} /> : null}
      {errorMessage ? <FeedbackBanner type="error" message={errorMessage} onDismiss={() => setErrorMessage('')} /> : null}

      {loading ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">Loading fees…</div>
      ) : (
        <DataTable title="All Fees" columns={[{ header: 'Student Name', accessor: 'studentName' }, { header: 'Admission #', accessor: 'admissionNumber' }, { header: 'Class', accessor: 'className' }, { header: 'Amount', accessor: 'amount' }, { header: 'Due Date', accessor: 'dueDate' }, { header: 'Status', accessor: 'status' }]} data={filteredFees} />
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Fee">
        <FeeForm
          students={students}
          isSaving={isSaving}
          onSubmit={async (values) => {
            setIsSaving(true);
            setErrorMessage('');
            try {
              const response = await apiClient.createFee(values);
              const fee = response.data;
              setFeesData((current) => [
                {
                  id: fee.id,
                  studentName: fee.student?.user?.name ?? 'Unknown student',
                  admissionNumber: fee.student?.admissionNumber ?? '—',
                  className: fee.student?.class?.name ?? '—',
                  amount: `$${Number(fee.amount ?? 0).toLocaleString()}`,
                  dueDate: fee.dueDate?.split('T')[0] ?? '—',
                  status: fee.status,
                },
                ...current,
              ]);
              setSuccessMessage('Fee created successfully.');
              setIsModalOpen(false);
            } catch (error: any) {
              console.error('Create fee failed', error);
              setErrorMessage(error?.response?.data?.message || 'Unable to create fee.');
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
