'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { DataTable } from '@/components/dashboard/data-table';
import { Plus, Search } from 'lucide-react';

export default function ExamsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const [examsData] = useState([
    {
      id: '1',
      title: 'Mathematics Midterm',
      code: 'MATH-01',
      subject: 'Mathematics',
      class: '10-A',
      date: '2024-02-15',
      totalMarks: '100',
      status: 'COMPLETED',
    },
    {
      id: '2',
      title: 'English Midterm',
      code: 'ENG-01',
      subject: 'English',
      class: '10-A',
      date: '2024-02-20',
      totalMarks: '100',
      status: 'ONGOING',
    },
    {
      id: '3',
      title: 'Science Midterm',
      code: 'SCI-01',
      subject: 'Science',
      class: '10-A',
      date: '2024-02-25',
      totalMarks: '100',
      status: 'SCHEDULED',
    },
  ]);

  const filteredExams = examsData.filter((exam) =>
    exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    exam.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Exams & Results
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Manage exams, marks, and results
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus size={18} />
          Schedule Exam
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Scheduled
            </p>
            <p className="text-3xl font-bold text-primary-600">12</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Ongoing
            </p>
            <p className="text-3xl font-bold text-warning-600">3</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Completed
            </p>
            <p className="text-3xl font-bold text-accent-600">25</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2">
            <Search size={20} className="text-slate-400" />
            <Input
              type="text"
              placeholder="Search exams..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-0 focus:ring-0"
            />
          </div>
        </CardContent>
      </Card>

      {/* Exams Table */}
      <DataTable
        title="All Exams"
        columns={[
          { header: 'Title', accessor: 'title' },
          { header: 'Code', accessor: 'code' },
          { header: 'Subject', accessor: 'subject' },
          { header: 'Class', accessor: 'class' },
          { header: 'Date', accessor: 'date' },
          { header: 'Total Marks', accessor: 'totalMarks' },
          { header: 'Status', accessor: 'status' },
        ]}
        data={filteredExams}
      />
    </div>
  );
}
