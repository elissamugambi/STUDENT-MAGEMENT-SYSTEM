'use client';

import { StatCard } from '@/components/dashboard/stat-card';
import { DataTable } from '@/components/dashboard/data-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminDashboard() {
  const stats = {
    totalStudents: 245,
    totalTeachers: 32,
    totalClasses: 15,
    attendanceRate: '92%',
  };

  const recentStudents = [
    {
      id: '1',
      name: 'John Doe',
      admissionNumber: 'SMS-001',
      class: '10-A',
      status: 'Active',
    },
    {
      id: '2',
      name: 'Jane Smith',
      admissionNumber: 'SMS-002',
      class: '10-B',
      status: 'Active',
    },
    {
      id: '3',
      name: 'Mike Johnson',
      admissionNumber: 'SMS-003',
      class: '9-A',
      status: 'Active',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
          Welcome to Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Here&apos;s an overview of your school&apos;s management system
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon="👨‍🎓"
          label="Total Students"
          value={stats.totalStudents}
          change="12% from last month"
          isPositive={true}
        />
        <StatCard
          icon="👨‍🏫"
          label="Total Teachers"
          value={stats.totalTeachers}
          change="2 new this month"
          isPositive={true}
        />
        <StatCard
          icon="🏫"
          label="Total Classes"
          value={stats.totalClasses}
          change="No change"
          isPositive={true}
        />
        <StatCard
          icon="📋"
          label="Attendance Rate"
          value={stats.attendanceRate}
          change="2% improvement"
          isPositive={true}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Student Enrollment Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-slate-400">
              <p>Chart Component - Will be implemented with Recharts</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Gender Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                  Male
                </p>
                <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2">
                  <div className="bg-primary-600 h-2 rounded-full" style={{ width: '55%' }} />
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                  Female
                </p>
                <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2">
                  <div className="bg-secondary-600 h-2 rounded-full" style={{ width: '45%' }} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Students Table */}
      <DataTable
        title="Recent Admissions"
        columns={[
          { header: 'Name', accessor: 'name' },
          { header: 'Admission #', accessor: 'admissionNumber' },
          { header: 'Class', accessor: 'class' },
          { header: 'Status', accessor: 'status' },
        ]}
        data={recentStudents}
        actionHref="/admin-dashboard/students"
        actionLabel="View All"
      />
    </div>
  );
}
