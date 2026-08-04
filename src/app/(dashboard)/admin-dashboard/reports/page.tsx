'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { AnalyticsChart } from '@/components/dashboard/analytics-chart';

interface ReportsSummary {
  studentCount: number;
  teacherCount: number;
  attendanceCount: number;
  feeCount: number;
  totalCollected: number;
  pendingAmount: number;
}

export default function ReportsPage() {
  const [summary, setSummary] = useState<ReportsSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSummary = async () => {
      try {
        const res = await fetch('/api/reports');
        const data = await res.json();
        setSummary(data?.data || null);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadSummary();
  }, []);

  const reportTabs = [
    {
      label: 'Attendance Report',
      value: 'attendance',
      content: (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3 dark:bg-slate-900/70">
                  <span className="font-medium">Recorded Attendance Entries</span>
                  <span className="font-semibold">{summary?.attendanceCount ?? 0}</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3 dark:bg-slate-900/70">
                  <span className="font-medium">Active Students</span>
                  <span className="font-semibold">{summary?.studentCount ?? 0}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ),
    },
    {
      label: 'Academic Report',
      value: 'academic',
      content: (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Academic Snapshot</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3 dark:bg-slate-900/70">
                  <span className="font-medium">Teachers Registered</span>
                  <span className="font-semibold">{summary?.teacherCount ?? 0}</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3 dark:bg-slate-900/70">
                  <span className="font-medium">Student Records</span>
                  <span className="font-semibold">{summary?.studentCount ?? 0}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ),
    },
    {
      label: 'Financial Report',
      value: 'financial',
      content: (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Fee Collection Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Total Fees Logged</span>
                  <Badge variant="success">{summary?.feeCount ?? 0}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Collected Amount</span>
                  <Badge variant="success">{summary ? `₹${summary.totalCollected.toLocaleString()}` : '₹0'}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Pending Amount</span>
                  <Badge variant="warning">{summary ? `₹${summary.pendingAmount.toLocaleString()}` : '₹0'}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Reports & Analytics</h1>
        <p className="text-slate-600 dark:text-slate-400">View comprehensive school analytics and reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-500">Students</p>
            <p className="text-2xl font-semibold">{summary?.studentCount ?? 0}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-500">Teachers</p>
            <p className="text-2xl font-semibold">{summary?.teacherCount ?? 0}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-500">Attendance Records</p>
            <p className="text-2xl font-semibold">{summary?.attendanceCount ?? 0}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Enrollment Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <AnalyticsChart />
        </CardContent>
      </Card>

      {loading ? <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-slate-500">Loading analytics…</div> : <Tabs tabs={reportTabs} />}
    </div>
  );
}
