import React from 'react';
import { cn } from '@/utils';

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  color?: 'primary' | 'success' | 'warning' | 'danger';
  showLabel?: boolean;
}

export function Progress({
  value,
  max = 100,
  color = 'primary',
  showLabel = true,
  className,
  ...props
}: ProgressProps) {
  const percentage = (value / max) * 100;

  const colorClasses = {
    primary: 'bg-primary-600',
    success: 'bg-accent-600',
    warning: 'bg-warning-600',
    danger: 'bg-red-600',
  };

  return (
    <div className="space-y-2">
      <div
        className={cn(
          'w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden',
          className
        )}
        {...props}
      >
        <div
          className={cn('h-full transition-all duration-300', colorClasses[color])}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {Math.round(percentage)}%
        </p>
      )}
    </div>
  );
}
