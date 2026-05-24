'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { DataTable } from '@/components/dashboard/data-table';
import { Plus, Search } from 'lucide-react';

export default function FeesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [feesData] = useState([
    {
      id: '1',
      studentName: 'John Doe',
      admissionNumber: 'SMS-001',
      class: '10-A',
      amount: '50,000',
      dueDate: '2024-01-31',
      status: 'PAID',
    },
    {
      id: '2',
      studentName: 'Jane Smith',
      admissionNumber: 'SMS-002',
      class: '10-B',
      amount: '50,000',
      dueDate: '2024-02-28',
      status: 'PENDING',
    },
    {
      id: '3',
      studentName: 'Mike Johnson',
      admissionNumber: 'SMS-003',
      class: '9-A',
      amount: '50,000',
      dueDate: '2024-01-15',
      status: 'OVERDUE',
    },
  ]);

  const filteredFees = feesData.filter((fee) => {
    const matchesSearch =
      fee.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fee.admissionNumber.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === 'all' || fee.status.toLowerCase() === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: feesData.length,
    paid: feesData.filter((f) => f.status === 'PAID').length,
    pending: feesData.filter((f) => f.status === 'PENDING').length,
    overdue: feesData.filter((f) => f.status === 'OVERDUE').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Fees Management
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Track and manage student fees
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus size={18} />
          Add Fee
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Total
            </p>
            <p className="text-2xl font-bold text-primary-600">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Paid
            </p>
            <p className="text-2xl font-bold text-accent-600">{stats.paid}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Pending
            </p>
            <p className="text-2xl font-bold text-warning-600">
              {stats.pending}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Overdue
            </p>
            <p className="text-2xl font-bold text-danger-600">{stats.overdue}</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Search size={20} className="text-slate-400" />
              <Input
                type="text"
                placeholder="Search by name or admission number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-0 focus:ring-0"
              />
            </div>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { label: 'All Status', value: 'all' },
                { label: 'Paid', value: 'paid' },
                { label: 'Pending', value: 'pending' },
                { label: 'Overdue', value: 'overdue' },
              ]}
            />
          </div>
        </CardContent>
      </Card>

      {/* Fees Table */}
      <DataTable
        title="All Fees"
        columns={[
          { header: 'Student Name', accessor: 'studentName' },
          { header: 'Admission #', accessor: 'admissionNumber' },
          { header: 'Class', accessor: 'class' },
          { header: 'Amount', accessor: 'amount' },
          { header: 'Due Date', accessor: 'dueDate' },
          { header: 'Status', accessor: 'status' },
        ]}
        data={filteredFees}
      />
    </div>
  );
}
