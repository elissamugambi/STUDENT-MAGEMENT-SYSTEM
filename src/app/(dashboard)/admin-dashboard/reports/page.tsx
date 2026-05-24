'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

export default function ReportsPage() {
  const reportTabs = [
    {
      label: 'Attendance Report',
      value: 'attendance',
      content: (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Class-wise Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {['10-A', '10-B', '9-A', '9-B'].map((cls) => (
                  <div key={cls} className="flex items-center justify-between">
                    <span className="font-medium">{cls}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                        <div
                          className="bg-accent-600 h-2 rounded-full"
                          style={{ width: Math.random() * 100 + '%' }}
                        />
                      </div>
                      <span className="text-sm font-semibold w-12">
                        {Math.round(Math.random() * 100)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      ),
    },
    {
      label: 'Academic Report',
      value: 'academic',
      content: (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Average Marks by Subject</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {['Mathematics', 'English', 'Science', 'History'].map(
                  (subject) => (
                    <div key={subject} className="flex items-center justify-between">
                      <span className="font-medium">{subject}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: Math.random() * 100 + '%' }}
                          />
                        </div>
                        <span className="text-sm font-semibold w-12">
                          {Math.round(Math.random() * 100)}
                        </span>
                      </div>
                    </div>
                  )
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      ),
    },
    {
      label: 'Financial Report',
      value: 'financial',
      content: (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Fee Collection Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Total Collection</span>
                  <Badge variant="success">₹24,50,000</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Pending Payment</span>
                  <Badge variant="warning">₹5,50,000</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Overdue</span>
                  <Badge variant="danger">₹2,00,000</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Reports & Analytics
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          View comprehensive school analytics and reports
        </p>
      </div>

      <Tabs tabs={reportTabs} />
    </div>
  );
}
