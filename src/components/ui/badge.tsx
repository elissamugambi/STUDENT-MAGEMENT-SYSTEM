import React from 'react';
import { cn } from '@/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral';
  size?: 'sm' | 'md';
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300',
      secondary: 'bg-secondary-50 dark:bg-secondary-950 text-secondary-700 dark:text-secondary-300',
      success: 'bg-accent-50 dark:bg-accent-950 text-accent-700 dark:text-accent-300',
      warning: 'bg-warning-50 dark:bg-warning-950 text-warning-700 dark:text-warning-300',
      danger: 'bg-danger-50 dark:bg-danger-950 text-danger-700 dark:text-danger-300',
      neutral: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-xs font-medium rounded',
      md: 'px-3 py-1 text-sm font-medium rounded-md',
    };

    return (
      <span
        ref={ref}
        className={cn(variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };
