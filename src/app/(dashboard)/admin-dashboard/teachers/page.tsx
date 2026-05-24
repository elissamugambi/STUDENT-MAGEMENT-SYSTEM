'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DataTable } from '@/components/dashboard/data-table';
import { Plus, Search } from 'lucide-react';

export default function TeachersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [teachers] = useState([
    {
      id: '1',
      name: 'Prof. Robert Davis',
      email: 'robert@example.com',
      subject: 'Mathematics',
      qualification: 'M.Sc',
      status: 'Active',
    },
    {
      id: '2',
      name: 'Dr. Sarah Wilson',
      email: 'sarah@example.com',
      subject: 'English',
      qualification: 'Ph.D',
      status: 'Active',
    },
    {
      id: '3',
      name: 'Ms. Emily Brown',
      email: 'emily@example.com',
      subject: 'Science',
      qualification: 'B.Ed',
      status: 'Active',
    },
  ]);

  const filteredTeachers = teachers.filter((teacher) =>
    teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Teachers
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Manage all teachers in the system
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus size={18} />
          Add Teacher
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2">
            <Search size={20} className="text-slate-400" />
            <Input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-0 focus:ring-0"
            />
          </div>
        </CardContent>
      </Card>

      <DataTable
        title="All Teachers"
        columns={[
          { header: 'Name', accessor: 'name' },
          { header: 'Email', accessor: 'email' },
          { header: 'Subject', accessor: 'subject' },
          { header: 'Qualification', accessor: 'qualification' },
          { header: 'Status', accessor: 'status' },
        ]}
        data={filteredTeachers}
      />
    </div>
  );
}
