'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { DataTable } from '@/components/dashboard/data-table';
import { Plus, Search, Calendar } from 'lucide-react';

export default function AttendancePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const [attendanceData] = useState([
    {
      id: '1',
      name: 'John Doe',
      admissionNumber: 'SMS-001',
      class: '10-A',
      status: 'PRESENT',
    },
    {
      id: '2',
      name: 'Jane Smith',
      admissionNumber: 'SMS-002',
      class: '10-B',
      status: 'ABSENT',
    },
    {
      id: '3',
      name: 'Mike Johnson',
      admissionNumber: 'SMS-003',
      class: '9-A',
      status: 'LATE',
    },
  ]);

  const filteredAttendance = attendanceData.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    present: attendanceData.filter((a) => a.status === 'PRESENT').length,
    absent: attendanceData.filter((a) => a.status === 'ABSENT').length,
    late: attendanceData.filter((a) => a.status === 'LATE').length,
    percentage: Math.round(
      (attendanceData.filter((a) => a.status === 'PRESENT').length /
        attendanceData.length) *
        100
    ),
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Attendance Management
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Track and manage student attendance
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus size={18} />
          Mark Attendance
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Present
            </p>
            <p className="text-2xl font-bold text-accent-600">{stats.present}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Absent
            </p>
            <p className="text-2xl font-bold text-danger-600">{stats.absent}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Late
            </p>
            <p className="text-2xl font-bold text-warning-600">{stats.late}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Percentage
            </p>
            <p className="text-2xl font-bold text-primary-600">
              {stats.percentage}%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <Calendar size={20} className="text-slate-400" />
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="border-0 focus:ring-0"
              />
            </div>
            <Select
              options={[
                { label: 'All Classes', value: 'all' },
                { label: '10-A', value: '10-a' },
                { label: '10-B', value: '10-b' },
                { label: '9-A', value: '9-a' },
              ]}
            />
            <div className="flex items-center gap-2">
              <Search size={20} className="text-slate-400" />
              <Input
                type="text"
                placeholder="Search by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-0 focus:ring-0"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Table */}
      <DataTable
        title="Daily Attendance"
        columns={[
          { header: 'Name', accessor: 'name' },
          { header: 'Admission #', accessor: 'admissionNumber' },
          { header: 'Class', accessor: 'class' },
          { header: 'Status', accessor: 'status' },
        ]}
        data={filteredAttendance}
      />
    </div>
  );
}
