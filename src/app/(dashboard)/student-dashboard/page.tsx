'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCard } from '@/components/dashboard/stat-card';
import { DataTable } from '@/components/dashboard/data-table';

export default function StudentDashboard() {
  const studentData = {
    name: 'John Doe',
    admissionNumber: 'SMS-001',
    class: '10-A',
    roll: '15',
    email: 'john@example.com',
    phone: '(555) 123-4567',
    address: '123 Main St, City, State',
    attendancePercentage: 92,
    totalMarks: 340,
    grade: 'A',
  };

  const recentResults = [
    {
      id: '1',
      subject: 'Mathematics',
      examDate: 'Jan 15, 2024',
      marks: '95/100',
      grade: 'A',
    },
    {
      id: '2',
      subject: 'English',
      examDate: 'Jan 20, 2024',
      marks: '88/100',
      grade: 'A',
    },
    {
      id: '3',
      subject: 'Science',
      examDate: 'Jan 25, 2024',
      marks: '91/100',
      grade: 'A',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
          Welcome, {studentData.name}
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Here&apos;s your academic overview
        </p>
      </div>

      {/* Student Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>Student Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">Admission #</p>
              <p className="font-semibold">{studentData.admissionNumber}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">Class</p>
              <p className="font-semibold">{studentData.class}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">Roll #</p>
              <p className="font-semibold">{studentData.roll}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">Email</p>
              <p className="font-semibold text-sm">{studentData.email}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          icon="📋"
          label="Attendance"
          value={`${studentData.attendancePercentage}%`}
          change="2% this month"
          isPositive={true}
        />
        <StatCard
          icon="📚"
          label="Total Marks"
          value={studentData.totalMarks}
          change="12% improvement"
          isPositive={true}
        />
        <StatCard
          icon="🎯"
          label="Grade"
          value={studentData.grade}
          change="Excellent performance"
          isPositive={true}
        />
      </div>

      {/* Recent Results Table */}
      <DataTable
        title="Recent Exam Results"
        columns={[
          { header: 'Subject', accessor: 'subject' },
          { header: 'Exam Date', accessor: 'examDate' },
          { header: 'Marks', accessor: 'marks' },
          { header: 'Grade', accessor: 'grade' },
        ]}
        data={recentResults}
      />
    </div>
  );
}
