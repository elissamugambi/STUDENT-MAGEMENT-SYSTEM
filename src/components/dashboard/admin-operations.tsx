'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { generateStudentCSVTemplate, generateTeacherCSVTemplate } from '@/lib/csv-import';
import { Input } from '@/components/ui/input';

export function AdminOperationsPanel() {
  const [studentFile, setStudentFile] = useState<File | null>(null);
  const [teacherFile, setTeacherFile] = useState<File | null>(null);
  const [studentImportLoading, setStudentImportLoading] = useState(false);
  const [teacherImportLoading, setTeacherImportLoading] = useState(false);
  const [notificationLoading, setNotificationLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusVariant, setStatusVariant] = useState<'success' | 'error' | 'neutral'>('neutral');
  const [emailTo, setEmailTo] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleImport = async (endpoint: string, file: File | null, setLoading: (value: boolean) => void) => {
    if (!file) {
      setStatusMessage('Please choose a CSV file before importing.');
      setStatusVariant('error');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        credentials: 'same-origin',
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || 'Import failed');
      }

      setStatusMessage(data?.message || 'Import completed successfully.');
      setStatusVariant('success');
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Import failed.');
      setStatusVariant('error');
    } finally {
      setLoading(false);
    }
  };

  const handleSendNotification = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!emailTo || !subject || !message) {
      setStatusMessage('Please fill in the recipient, subject, and message.');
      setStatusVariant('error');
      return;
    }

    setNotificationLoading(true);

    try {
      const response = await fetch('/api/notifications/send', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: emailTo,
          subject,
          html: `<div style="font-family: Arial, sans-serif; line-height: 1.6;"><h2>${subject}</h2><p>${message}</p></div>`,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.message || 'Notification failed');
      }

      setStatusMessage(data?.message || 'Notification sent successfully.');
      setStatusVariant('success');
      setEmailTo('');
      setSubject('');
      setMessage('');
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Notification failed.');
      setStatusVariant('error');
    } finally {
      setNotificationLoading(false);
    }
  };

  const downloadTemplate = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Admin Operations</CardTitle>
          <Badge variant="success">Ready</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {statusMessage ? (
          <div className={`rounded-lg border px-4 py-3 text-sm ${statusVariant === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : statusVariant === 'error' ? 'border-red-200 bg-red-50 text-red-700' : 'border-slate-200 bg-slate-50 text-slate-600'}`}>
            {statusMessage}
          </div>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4">
            <h3 className="font-semibold text-slate-900">Bulk Student Import</h3>
            <p className="mt-1 text-sm text-slate-600">Upload a CSV file with student names, emails, and class details.</p>
            <div className="mt-4 space-y-3">
              <label className="block text-sm font-medium text-slate-700">Choose CSV file</label>
              <input type="file" accept=".csv" onChange={(event) => setStudentFile(event.target.files?.[0] || null)} className="block w-full text-sm" />
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => handleImport('/api/import/students', studentFile, setStudentImportLoading)} disabled={studentImportLoading}>
                  {studentImportLoading ? 'Importing…' : 'Import Students'}
                </Button>
                <Button variant="secondary" onClick={() => downloadTemplate(generateStudentCSVTemplate(), 'students-template.csv')}>
                  Download Template
                </Button>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <h3 className="font-semibold text-slate-900">Bulk Teacher Import</h3>
            <p className="mt-1 text-sm text-slate-600">Upload a CSV file with teacher names, emails, qualifications, and departments.</p>
            <div className="mt-4 space-y-3">
              <label className="block text-sm font-medium text-slate-700">Choose CSV file</label>
              <input type="file" accept=".csv" onChange={(event) => setTeacherFile(event.target.files?.[0] || null)} className="block w-full text-sm" />
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => handleImport('/api/import/teachers', teacherFile, setTeacherImportLoading)} disabled={teacherImportLoading}>
                  {teacherImportLoading ? 'Importing…' : 'Import Teachers'}
                </Button>
                <Button variant="secondary" onClick={() => downloadTemplate(generateTeacherCSVTemplate(), 'teachers-template.csv')}>
                  Download Template
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 p-4">
          <h3 className="font-semibold text-slate-900">Send Notification</h3>
          <p className="mt-1 text-sm text-slate-600">Send an email notification to any registered user.</p>
          <form onSubmit={handleSendNotification} className="mt-4 space-y-3">
            <Input label="Recipient email" value={emailTo} onChange={(event) => setEmailTo(event.target.value)} placeholder="Recipient email" />
            <Input label="Subject" value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="Subject" />
            <label className="block text-sm font-medium text-slate-700">
              Message
              <textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Message" rows={4} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            </label>
            <Button type="submit" disabled={notificationLoading}>
              {notificationLoading ? 'Sending…' : 'Send Notification'}
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
