'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCard } from '@/components/dashboard/stat-card';
import { DataTable } from '@/components/dashboard/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { apiClient } from '@/lib/api-client';
import { Download } from 'lucide-react';

interface StudentData {
  id: string;
  name: string;
  email: string;
  admissionNumber?: string;
  className?: string;
  rollNumber?: string;
}

interface ResultItem {
  id: string;
  subject: string;
  examDate: string;
  marks: string;
  grade: string;
}

export default function StudentDashboard() {
  const [studentData, setStudentData] = useState<StudentData | null>(null);
  const [results, setResults] = useState<ResultItem[]>([]);
  const [attendance, setAttendance] = useState<{ status: string }[]>([]);
  const [fees, setFees] = useState<{ amount: number; status: string; dueDate: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const me = await apiClient.getCurrentUser();
        const user = me?.user;
        const students = await apiClient.getStudents();
        const student = Array.isArray(students?.data)
          ? students.data.find((item: any) => item.user?.email === user?.email)
          : null;

        setStudentData({
          id: student?.id || user?.id || '',
          name: user?.name || 'Student',
          email: user?.email || '',
          admissionNumber: student?.admissionNumber || '—',
          className: student?.class?.name ? `${student.class.name} ${student.class.section || ''}`.trim() : '—',
          rollNumber: student?.admissionNumber || '—',
        });

        const resultsResponse = await apiClient.getExams();
        const resultRows: ResultItem[] = [];
        if (Array.isArray(resultsResponse?.data)) {
          resultsResponse.data.slice(0, 5).forEach((item: any) => {
            resultRows.push({
              id: item.id,
              subject: item.subject?.name || item.title || 'Exam',
              examDate: item.examDate ? new Date(item.examDate).toLocaleDateString() : 'Pending',
              marks: item.totalMarks ? `${item.totalMarks}/${item.totalMarks}` : '—',
              grade: item.grade || '—',
            });
          });
        }
        setResults(resultRows);

        const attendanceResponse = await apiClient.getAttendance();
        setAttendance(Array.isArray(attendanceResponse?.data) ? attendanceResponse.data : []);

        const feesResponse = await apiClient.getFees();
        setFees(Array.isArray(feesResponse?.data) ? feesResponse.data : []);
      } catch (error) {
        console.error('Failed to load student dashboard data', error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const attendanceRate = attendance.length > 0
    ? `${Math.round((attendance.filter((item) => item.status === 'PRESENT').length / attendance.length) * 100)}%`
    : '0%';
  const pendingFees = fees.filter((fee) => fee.status !== 'PAID').length;
  const avgPercentage = results.length > 0
    ? Math.round(
        results.reduce((sum, r) => {
          const [marks, total] = r.marks.split('/').map(Number);
          return sum + (total > 0 ? (marks / total) * 100 : 0);
        }, 0) / results.length
      )
    : 0;

  if (loading) {
    return <div className="text-sm text-slate-500">Loading your dashboard…</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
          Welcome, {studentData?.name || 'Student'}
        </h1>
        <p className="text-slate-600 dark:text-slate-400">Here&apos;s your academic overview</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Student Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">Admission #</p>
              <p className="font-semibold">{studentData?.admissionNumber || '—'}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">Class</p>
              <p className="font-semibold">{studentData?.className || '—'}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">Roll #</p>
              <p className="font-semibold">{studentData?.rollNumber || '—'}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">Email</p>
              <p className="font-semibold text-sm">{studentData?.email || '—'}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon="📋" label="Attendance" value={attendanceRate} change="Based on recorded entries" isPositive={true} />
        <StatCard icon="📚" label="Pending Fees" value={`₹${pendingFees}`} change="Pending invoices" isPositive={pendingFees === 0} />
        <StatCard icon="🎯" label="Average Performance" value={`${avgPercentage}%`} change={avgPercentage >= 75 ? 'Excellent progress' : 'Keep improving'} isPositive={avgPercentage >= 75} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Export Documents</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button className="gap-2">
            <Download className="h-4 w-4" />
            Download Transcript
          </Button>
          <Button variant="secondary" className="gap-2">
            <Download className="h-4 w-4" />
            Download Attendance Certificate
          </Button>
        </CardContent>
      </Card>

      <DataTable
        title="Recent Exam Results"
        columns={[
          { header: 'Subject', accessor: 'subject' },
          { header: 'Exam Date', accessor: 'examDate' },
          { header: 'Marks', accessor: 'marks' },
          { header: 'Grade', accessor: 'grade' },
        ]}
        data={results.length > 0 ? results : [{ id: 'empty', subject: 'No results yet', examDate: '—', marks: '—', grade: '—' }]}
      />

      <Card>
        <CardHeader>
          <CardTitle>Fee Status</CardTitle>
        </CardHeader>
        <CardContent>
          {fees.length === 0 ? (
            <p className="text-sm text-slate-500">No fee records found</p>
          ) : (
            <div className="space-y-3">
              {fees.slice(0, 4).map((fee, index) => (
                <div key={`${fee.dueDate}-${index}`} className="flex items-center justify-between rounded-lg border p-3">
                  <div>
                    <p className="font-medium">Due {new Date(fee.dueDate).toLocaleDateString()}</p>
                    <p className="text-sm text-slate-500">₹{fee.amount}</p>
                  </div>
                  <Badge variant={fee.status === 'PAID' ? 'success' : 'warning'}>{fee.status}</Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
