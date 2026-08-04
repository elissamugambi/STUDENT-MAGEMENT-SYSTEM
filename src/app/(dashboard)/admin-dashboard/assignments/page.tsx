'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PageHeader } from '@/components/common/page-header';
import { FeedbackBanner } from '@/components/ui/feedback-banner';
import { Plus, Search, Sparkles } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { apiClient } from '@/lib/api-client';

interface AssignmentRecord {
  id: string;
  title: string;
  description?: string | null;
  dueDate: string;
  createdAt: string;
  teacher?: { user?: { name?: string | null } };
}

export default function AssignmentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [assignments, setAssignments] = useState<AssignmentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [formData, setFormData] = useState({ title: '', description: '', dueDate: '' });

  useEffect(() => {
    const loadAssignments = async () => {
      try {
        const result = await apiClient.getAssignments();
        const assignmentData = result.data ?? [];
        setAssignments(
          assignmentData.map((assignment: any) => ({
            id: assignment.id,
            title: assignment.title ?? '',
            description: assignment.description ?? '',
            dueDate: assignment.dueDate ? assignment.dueDate.split('T')[0] : '',
            createdAt: assignment.createdAt ?? new Date().toISOString(),
            teacher: assignment.teacher,
          }))
        );
      } catch (error) {
        console.error('Failed to load assignments', error);
      } finally {
        setLoading(false);
      }
    };

    void loadAssignments();
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await apiClient.createAssignment(formData);
      const createdAssignment = response.data;
      setAssignments((current) => [
        {
          id: createdAssignment.id,
          title: createdAssignment.title ?? '',
          description: createdAssignment.description ?? '',
          dueDate: createdAssignment.dueDate ? createdAssignment.dueDate.split('T')[0] : '',
          createdAt: createdAssignment.createdAt ?? new Date().toISOString(),
          teacher: createdAssignment.teacher,
        },
        ...current,
      ]);
      setFormData({ title: '', description: '', dueDate: '' });
      setFeedback({ type: 'success', message: 'Assignment created successfully.' });
    } catch (error: any) {
      console.error('Create assignment failed', error);
      setFeedback({ type: 'error', message: error?.response?.data?.message || 'We could not create the assignment right now.' });
    } finally {
      setSubmitting(false);
    }
  };

  const filteredAssignments = useMemo(
    () =>
      assignments.filter((assignment) =>
        assignment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (assignment.description || '').toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [assignments, searchQuery]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assignments"
        description="Manage and track classroom assignments with clear status and due-date visibility."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Total Assignments</p>
            <p className="text-3xl font-bold text-primary-600">{assignments.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Upcoming</p>
            <p className="text-3xl font-bold text-warning-600">{assignments.filter((a) => new Date(a.dueDate) > new Date()).length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Recently Added</p>
            <p className="text-3xl font-bold text-accent-600">{assignments.slice(0, 3).length}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Title"
                aria-label="Assignment title"
                value={formData.title}
                onChange={(event) => setFormData((current) => ({ ...current, title: event.target.value }))}
                required
              />
              <Input
                label="Due date"
                type="date"
                value={formData.dueDate}
                onChange={(event) => setFormData((current) => ({ ...current, dueDate: event.target.value }))}
                required
              />
            </div>
            <Textarea
              label="Description"
              aria-label="Assignment description"
              rows={4}
              value={formData.description}
              onChange={(event) => setFormData((current) => ({ ...current, description: event.target.value }))}
              required
            />
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              {feedback ? <FeedbackBanner type={feedback.type} message={feedback.message} /> : null}
              <Button type="submit" className="flex items-center gap-2 self-end" disabled={submitting}>
                <Plus size={18} />{submitting ? 'Creating…' : 'Create Assignment'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2">
            <Search size={20} className="text-slate-400" />
            <Input
              type="text"
              aria-label="Search assignments"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-100/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 placeholder-slate-600 dark:placeholder-slate-400"
            />
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">Loading assignments…</div>
      ) : filteredAssignments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
          <Sparkles className="mx-auto mb-3 h-6 w-6" />No assignments found yet.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAssignments.map((assignment) => (
            <Card key={assignment.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{assignment.title}</h3>
                      <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-900/50 dark:text-primary-300">Active</span>
                    </div>
                    <p className="mb-2 text-slate-600 dark:text-slate-400">{assignment.description || 'No description provided.'}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                      <span>Assigned by: {assignment.teacher?.user?.name || 'Teacher'}</span>
                      <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
