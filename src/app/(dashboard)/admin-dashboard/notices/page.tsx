'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search } from 'lucide-react';
import { useState } from 'react';

export default function NoticesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const [notices] = useState([
    {
      id: '1',
      title: 'Annual Sports Day 2024',
      content: 'The annual sports day will be held on March 15, 2024.',
      date: '2024-02-28',
      author: 'Principal',
      type: 'EVENT',
    },
    {
      id: '2',
      title: 'Holiday Announcement',
      content: 'School will be closed from March 25 to April 5 for summer vacation.',
      date: '2024-02-25',
      author: 'Admin',
      type: 'HOLIDAY',
    },
    {
      id: '3',
      title: 'Parent-Teacher Meeting',
      content: 'PTM will be conducted on March 10, 2024. Parents are requested to attend.',
      date: '2024-02-20',
      author: 'Director',
      type: 'MEETING',
    },
  ]);

  const filteredNotices = notices.filter((notice) =>
    notice.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const typeColors = {
    EVENT: 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300',
    HOLIDAY: 'bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300',
    MEETING: 'bg-warning-100 dark:bg-warning-900 text-warning-700 dark:text-warning-300',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Notices & Announcements
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Important announcements and school notices
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus size={18} />
          Post Notice
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2">
            <Search size={20} className="text-slate-400" />
            <Input
              type="text"
              placeholder="Search notices..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-0 focus:ring-0"
            />
          </div>
        </CardContent>
      </Card>

      {/* Notices List */}
      <div className="space-y-4">
        {filteredNotices.map((notice) => (
          <Card key={notice.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {notice.title}
                    </h3>
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${
                        typeColors[notice.type as keyof typeof typeColors]
                      }`}
                    >
                      {notice.type}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 mb-3">
                    {notice.content}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                    <span>By {notice.author}</span>
                    <span>{new Date(notice.date).toLocaleDateString()}</span>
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
