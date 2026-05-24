'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DataTable } from '@/components/dashboard/data-table';
import { Plus, Search } from 'lucide-react';

export default function StudentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [students] = useState([
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      admissionNumber: 'SMS-001',
      class: '10-A',
      status: 'Active',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      admissionNumber: 'SMS-002',
      class: '10-B',
      status: 'Active',
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike@example.com',
      admissionNumber: 'SMS-003',
      class: '9-A',
      status: 'Active',
    },
  ]);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Students
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Manage all students in the system
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus size={18} />
          Add Student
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
        title="All Students"
        columns={[
          { header: 'Name', accessor: 'name' },
          { header: 'Email', accessor: 'email' },
          { header: 'Admission #', accessor: 'admissionNumber' },
          { header: 'Class', accessor: 'class' },
          { header: 'Status', accessor: 'status' },
        ]}
        data={filteredStudents}
      />
    </div>
  );
}
