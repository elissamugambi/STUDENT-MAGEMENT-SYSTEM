'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search } from 'lucide-react';
import { useState } from 'react';

export default function AssignmentsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const [assignments] = useState([
    {
      id: '1',
      title: 'Mathematics: Chapter 5 Exercises',
      subject: 'Mathematics',
      class: '10-A',
      dueDate: '2024-03-05',
      description: 'Complete all exercises from page 45-50',
      assignedBy: 'Mr. Smith',
      status: 'PENDING',
    },
    {
      id: '2',
      title: 'English: Essay Writing',
      subject: 'English',
      class: '10-B',
      dueDate: '2024-03-08',
      description: 'Write a 500-word essay on any topic of your choice',
      assignedBy: 'Ms. Johnson',
      status: 'PENDING',
    },
    {
      id: '3',
      title: 'Science: Lab Report',
      subject: 'Science',
      class: '9-A',
      dueDate: '2024-03-03',
      description: 'Submit detailed lab report from the experiment',
      assignedBy: 'Dr. Brown',
      status: 'COMPLETED',
    },
  ]);

  const filteredAssignments = assignments.filter((assignment) =>
    assignment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    assignment.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const statusColors = {
    PENDING: 'bg-warning-100 dark:bg-warning-900 text-warning-700 dark:text-warning-300',
    COMPLETED: 'bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300',
    SUBMITTED: 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Assignments
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Manage and track student assignments
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus size={18} />
          Create Assignment
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Total Assignments
            </p>
            <p className="text-3xl font-bold text-primary-600">
              {assignments.length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Pending
            </p>
            <p className="text-3xl font-bold text-warning-600">
              {assignments.filter((a) => a.status === 'PENDING').length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Completed
            </p>
            <p className="text-3xl font-bold text-accent-600">
              {assignments.filter((a) => a.status === 'COMPLETED').length}
            </p>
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
              placeholder="Search assignments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-0 focus:ring-0"
            />
          </div>
        </CardContent>
      </Card>

      {/* Assignments List */}
      <div className="space-y-4">
        {filteredAssignments.map((assignment) => (
          <Card key={assignment.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {assignment.title}
                    </h3>
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${
                        statusColors[
                          assignment.status as keyof typeof statusColors
                        ]
                      }`}
                    >
                      {assignment.status}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 mb-2">
                    {assignment.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                    <span>Class: {assignment.class}</span>
                    <span>Subject: {assignment.subject}</span>
                    <span>Assigned by: {assignment.assignedBy}</span>
                    <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
