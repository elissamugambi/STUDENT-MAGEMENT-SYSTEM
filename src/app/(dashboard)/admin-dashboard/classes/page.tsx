'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DataTable } from '@/components/dashboard/data-table';
import { Plus, Search } from 'lucide-react';

export default function ClassesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [classes] = useState([
    {
      id: '1',
      name: 'Grade 10',
      section: 'A',
      teacher: 'Prof. Robert Davis',
      students: '45',
      capacity: '50',
    },
    {
      id: '2',
      name: 'Grade 10',
      section: 'B',
      teacher: 'Dr. Sarah Wilson',
      students: '42',
      capacity: '50',
    },
    {
      id: '3',
      name: 'Grade 9',
      section: 'A',
      teacher: 'Ms. Emily Brown',
      students: '38',
      capacity: '50',
    },
  ]);

  const filteredClasses = classes.filter((cls) =>
    cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cls.teacher.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Classes
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Manage all classes in the system
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus size={18} />
          Add Class
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2">
            <Search size={20} className="text-slate-400" />
            <Input
              type="text"
              placeholder="Search by name or teacher..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-0 focus:ring-0"
            />
          </div>
        </CardContent>
      </Card>

      <DataTable
        title="All Classes"
        columns={[
          { header: 'Name', accessor: 'name' },
          { header: 'Section', accessor: 'section' },
          { header: 'Teacher', accessor: 'teacher' },
          { header: 'Students', accessor: 'students' },
          { header: 'Capacity', accessor: 'capacity' },
        ]}
        data={filteredClasses}
      />
    </div>
  );
}
