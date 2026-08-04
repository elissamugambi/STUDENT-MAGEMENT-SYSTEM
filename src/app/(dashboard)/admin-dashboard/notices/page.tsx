'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { PageHeader } from '@/components/common/page-header';
import { FeedbackBanner } from '@/components/ui/feedback-banner';
import { Plus, Search, Sparkles } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { apiClient } from '@/lib/api-client';

interface NoticeRecord {
  id: string;
  title: string;
  content: string;
  visibility: string;
  createdAt: string;
}

export default function NoticesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [notices, setNotices] = useState<NoticeRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [formData, setFormData] = useState({ title: '', content: '', visibility: 'PUBLIC' });

  useEffect(() => {
    const loadNotices = async () => {
      try {
        const result = await apiClient.getNotices();
        const noticeData = result.data ?? [];
        setNotices(
          noticeData.map((notice: any) => ({
            id: notice.id,
            title: notice.title ?? '',
            content: notice.content ?? '',
            visibility: notice.visibility ?? 'PUBLIC',
            createdAt: notice.createdAt ?? new Date().toISOString(),
          }))
        );
      } catch (error) {
        console.error('Failed to load notices', error);
      } finally {
        setLoading(false);
      }
    };

    void loadNotices();
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await apiClient.createNotice(formData);
      const createdNotice = response.data;
      setNotices((current) => [
        {
          id: createdNotice.id,
          title: createdNotice.title ?? '',
          content: createdNotice.content ?? '',
          visibility: createdNotice.visibility ?? 'PUBLIC',
          createdAt: createdNotice.createdAt ?? new Date().toISOString(),
        },
        ...current,
      ]);
      setFormData({ title: '', content: '', visibility: 'PUBLIC' });
      setFeedback({ type: 'success', message: 'Notice posted successfully.' });
    } catch (error: any) {
      console.error('Create notice failed', error);
      setFeedback({ type: 'error', message: error?.response?.data?.message || 'We could not post the notice right now.' });
    } finally {
      setSubmitting(false);
    }
  };

  const filteredNotices = useMemo(
    () =>
      notices.filter((notice) =>
        notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        notice.content.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [notices, searchQuery]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notices & Announcements"
        description="Share important school updates and keep the community informed."
      />

      <Card>
        <CardContent className="pt-6">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Title"
                aria-label="Notice title"
                value={formData.title}
                onChange={(event) => setFormData((current) => ({ ...current, title: event.target.value }))}
                required
              />
              <Select
                label="Visibility"
                value={formData.visibility}
                onChange={(event) => setFormData((current) => ({ ...current, visibility: event.target.value }))}
                options={[
                  { label: 'Public', value: 'PUBLIC' },
                  { label: 'Parents', value: 'PARENTS' },
                  { label: 'Staff', value: 'STAFF' },
                ]}
              />
            </div>
            <Textarea
              label="Message"
              aria-label="Notice message"
              rows={4}
              value={formData.content}
              onChange={(event) => setFormData((current) => ({ ...current, content: event.target.value }))}
              required
            />
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              {feedback ? <FeedbackBanner type={feedback.type} message={feedback.message} /> : null}
              <Button type="submit" className="flex items-center gap-2 self-end" disabled={submitting}>
                <Plus size={18} />{submitting ? 'Posting…' : 'Post Notice'}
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
              aria-label="Search notices"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-100/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 placeholder-slate-600 dark:placeholder-slate-400"
            />
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">Loading notices…</div>
      ) : filteredNotices.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
          <Sparkles className="mx-auto mb-3 h-6 w-6" />No notices available yet.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredNotices.map((notice) => (
            <Card key={notice.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{notice.title}</h3>
                      <span className="rounded-full bg-secondary-100 px-3 py-1 text-xs font-semibold text-secondary-700 dark:bg-secondary-900/50 dark:text-secondary-300">{notice.visibility}</span>
                    </div>
                    <p className="mb-3 text-slate-600 dark:text-slate-400">{notice.content}</p>
                    <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                      <span>Posted: {new Date(notice.createdAt).toLocaleDateString()}</span>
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
