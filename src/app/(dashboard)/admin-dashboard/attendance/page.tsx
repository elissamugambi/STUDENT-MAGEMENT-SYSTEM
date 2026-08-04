'use client';

import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { DataTable } from '@/components/dashboard/data-table';
import { PageHeader } from '@/components/common/page-header';
import { Plus, Search, Calendar } from 'lucide-react';
import { apiClient } from '@/lib/api-client';

interface AttendanceRow {
  id: string;
  name: string;
  admissionNumber: string;
  className: string;
  status: string;
  date: string;
}

export default function AttendancePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceData, setAttendanceData] = useState<AttendanceRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const result = await apiClient.getAttendance(selectedDate);
        const data = result.data ?? [];
        setAttendanceData(
          data.map((item: any) => ({
            id: item.id,
            name: item.student?.user?.name ?? 'Unknown student',
            admissionNumber: item.student?.admissionNumber ?? '—',
            className: item.student?.class?.name ?? '—',
            status: item.status,
            date: item.date?.split('T')[0] ?? selectedDate,
          }))
        );
      } catch (error) {
        console.error('Failed to load attendance', error);
      } finally {
        setLoading(false);
      }
    };

    void fetchAttendance();
  }, [selectedDate]);

  const filteredAttendance = useMemo(
    () => attendanceData.filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [attendanceData, searchQuery]
  );

  const stats = {
    present: attendanceData.filter((a) => a.status === 'PRESENT').length,
    absent: attendanceData.filter((a) => a.status === 'ABSENT').length,
    late: attendanceData.filter((a) => a.status === 'LATE').length,
    percentage: attendanceData.length === 0 ? 0 : Math.round((attendanceData.filter((a) => a.status === 'PRESENT').length / attendanceData.length) * 100),
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance Management"
        description="Track and review daily student attendance with quick summaries."
        action={
          <Button className="flex items-center gap-2">
            <Plus size={18} />Mark Attendance
          </Button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Present</p>
            <p className="text-2xl font-bold text-accent-600">{stats.present}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Absent</p>
            <p className="text-2xl font-bold text-danger-600">{stats.absent}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Late</p>
            <p className="text-2xl font-bold text-warning-600">{stats.late}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Percentage</p>
            <p className="text-2xl font-bold text-primary-600">{stats.percentage}%</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <Calendar size={20} className="text-slate-400" />
              <Input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="bg-slate-100/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 placeholder-slate-600 dark:placeholder-slate-400" />
            </div>
            <Select label="Class" options={[{ label: 'All Classes', value: 'all' }, { label: '10-A', value: '10-a' }, { label: '10-B', value: '10-b' }, { label: '9-A', value: '9-a' }]} />
            <div className="flex items-center gap-2">
              <Search size={20} className="text-slate-400" />
              <Input type="text" aria-label="Search attendance" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="bg-slate-100/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 placeholder-slate-600 dark:placeholder-slate-400" />
            </div>
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">Loading attendance…</div>
      ) : (
        <DataTable title="Daily Attendance" columns={[{ header: 'Name', accessor: 'name' }, { header: 'Admission #', accessor: 'admissionNumber' }, { header: 'Class', accessor: 'className' }, { header: 'Status', accessor: 'status' }]} data={filteredAttendance} />
      )}
    </div>
  );
}
