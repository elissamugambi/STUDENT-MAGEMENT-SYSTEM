import { Card, CardContent } from '@/components/ui/card';
import { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
}

export function StatCard({
  icon,
  label,
  value,
  change,
  isPositive = true,
}: StatCardProps) {
  return (
    <Card className="border-slate-200/70 bg-gradient-to-br from-white to-slate-50 dark:border-slate-800 dark:from-slate-900 dark:to-slate-900/70">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              {label}
            </p>
            <p className="text-3xl font-bold text-slate-900 dark:text-white truncate">
              {value}
            </p>
            {change && (
              <p
                className={`text-xs mt-2 font-medium ${
                  isPositive
                    ? 'text-accent-600 dark:text-accent-400'
                    : 'text-danger-600 dark:text-danger-400'
                }`}
              >
                {isPositive ? '▲' : '▼'} {change}
              </p>
            )}
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-2xl text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
