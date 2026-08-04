'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { StatCard } from '@/components/dashboard/stat-card';
import { DataTable } from '@/components/dashboard/data-table';
import { AnalyticsChart } from '@/components/dashboard/analytics-chart';
import { TeacherMiniCard } from '@/components/dashboard/teacher-mini-card';
import { AdminOperationsPanel } from '@/components/dashboard/admin-operations';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/common/page-header';
import { FeedbackBanner } from '@/components/ui/feedback-banner';
import { ArrowRight, Sparkles } from 'lucide-react';
import { apiClient } from '@/lib/api-client';

interface SummaryData {
  studentCount: number;
  teacherCount: number;
  attendanceCount: number;
  feeCount: number;
  totalCollected: number;
  pendingAmount: number;
}

interface StudentRow {
  id: string;
  name: string;
  admissionNumber: string;
  class: string;
  status: string;
}

export default function AdminDashboard() {
  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [classCount, setClassCount] = useState<number>(0);
  const [latestTeacher, setLatestTeacher] = useState<{ id: string; name?: string | null; email?: string | null; phone?: string | null; avatar?: string | null; specialization?: string | null; qualification?: string | null; isActive?: boolean } | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [summaryData, studentsData, classesData, teachersData] = await Promise.all([
          apiClient.getReports(),
          apiClient.getStudents(),
          apiClient.getClasses(),
          apiClient.getTeachers(),
        ]);

        setSummary(summaryData?.data || null);
        setClassCount(Array.isArray(classesData?.data) ? classesData.data.length : 0);
        const teachersArr = Array.isArray(teachersData?.data) ? teachersData.data : [];
        setLatestTeacher(
          teachersArr.length > 0
            ? {
                id: teachersArr[0].id,
                name: teachersArr[0].user?.name ?? null,
                email: teachersArr[0].user?.email ?? null,
                phone: teachersArr[0].phone ?? null,
                avatar: teachersArr[0].user?.avatar ?? null,
                specialization: teachersArr[0].specialization ?? null,
                qualification: teachersArr[0].qualification ?? null,
                isActive: teachersArr[0].user?.isActive ?? true,
              }
            : null
        );
        setStudents(
          (studentsData?.data || []).slice(0, 5).map((student: any) => ({
            id: student.id,
            name: student.user?.name || 'Unnamed student',
            admissionNumber: student.admissionNumber || '—',
            class: student.class?.name || 'Unassigned',
            status: student.user?.isActive ? 'Active' : 'Pending',
          }))
        );
      } catch (error) {
        console.error(error);
        setErrorMessage('Unable to load the latest dashboard data right now.');
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const stats = summary
    ? {
        totalStudents: summary.studentCount,
        totalTeachers: summary.teacherCount,
        totalClasses: classCount,
        attendanceRate: `${Math.min(100, Math.round((summary.attendanceCount / Math.max(1, summary.studentCount)) * 10))}%`,
      }
    : {
        totalStudents: 0,
        totalTeachers: 0,
        totalClasses: classCount,
        attendanceRate: '0%',
      };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Welcome to Dashboard"
        description="A focused overview of your school operations and recent activity."
        action={<div className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-sm font-medium text-primary-700 dark:border-primary-800 dark:bg-primary-950/40 dark:text-primary-300"><Sparkles size={16} /> Live data</div>}
      />

      {errorMessage ? <FeedbackBanner type="error" message={errorMessage} /> : null}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon="👨‍🎓" label="Total Students" value={stats.totalStudents} change="Live from database" isPositive={true} />
        <StatCard icon="👨‍🏫" label="Total Teachers" value={stats.totalTeachers} change="Live from database" isPositive={true} />
        <StatCard icon="🏫" label="Total Classes" value={stats.totalClasses} change="Managed in school setup" isPositive={true} />
        <StatCard icon="📋" label="Attendance Rate" value={stats.attendanceRate} change="Based on recorded entries" isPositive={true} />
      </div>

      <Card className="border-primary-100 bg-gradient-to-br from-primary-50 to-slate-50 dark:from-primary-950/40 dark:to-slate-900/70">
        <CardHeader>
          <CardTitle>Quick actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {[
              { href: '/admin-dashboard/students', label: 'Manage students' },
              { href: '/admin-dashboard/teachers', label: 'Manage teachers' },
              { href: '/admin-dashboard/attendance', label: 'Review attendance' },
              { href: '/admin-dashboard/fees', label: 'Check fees' },
              { href: '/admin-dashboard/reports', label: 'Open reports' },
            ].map((action) => (
              <Link key={action.href} href={action.href} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-primary-300 hover:text-primary-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200">
                <span>{action.label}</span>
                <ArrowRight size={16} />
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Student Enrollment Trend</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? <div className="text-sm text-slate-500">Loading analytics…</div> : <AnalyticsChart />}
          </CardContent>
        </Card>

        {latestTeacher ? (
          <TeacherMiniCard
            id={latestTeacher.id}
            name={latestTeacher.name}
            email={latestTeacher.email}
            phone={latestTeacher.phone}
            avatar={latestTeacher.avatar}
            specialization={latestTeacher.specialization}
            qualification={latestTeacher.qualification}
            isActive={latestTeacher.isActive}
          />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>School Snapshot</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-900/70">
                  <p className="font-semibold text-slate-900 dark:text-white">Fees logged</p>
                  <p>{summary?.feeCount ?? 0}</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-900/70">
                  <p className="font-semibold text-slate-900 dark:text-white">Collected</p>
                  <p>${summary?.totalCollected?.toLocaleString() ?? 0}</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-900/70">
                  <p className="font-semibold text-slate-900 dark:text-white">Pending</p>
                  <p>${summary?.pendingAmount?.toLocaleString() ?? 0}</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-900/70">
                  <p className="font-semibold text-slate-900 dark:text-white">Teachers Registered</p>
                  <p className="font-semibold">{summary?.teacherCount ?? 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <AdminOperationsPanel />

      <DataTable
        title="Recent Admissions"
        columns={[
          { header: 'Name', accessor: 'name' },
          { header: 'Admission #', accessor: 'admissionNumber' },
          { header: 'Class', accessor: 'class' },
          { header: 'Status', accessor: 'status' },
        ]}
        data={students.length > 0 ? students : [{ id: 'empty', name: 'No students yet', admissionNumber: '—', class: '—', status: 'Pending' }]}
        actionHref="/admin-dashboard/students"
        actionLabel="View All"
      />
    </div>
  );
}
