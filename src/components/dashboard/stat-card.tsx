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
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              {label}
            </p>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">
              {value}
            </p>
            {change && (
              <p
                className={`text-xs mt-2 ${
                  isPositive
                    ? 'text-accent-600'
                    : 'text-danger-600'
                }`}
              >
                {isPositive ? '↑' : '↓'} {change}
              </p>
            )}
          </div>
          <div className="text-4xl opacity-20">{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
}
