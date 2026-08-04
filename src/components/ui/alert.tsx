import React from 'react';
import { cn } from '@/utils';

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  description?: string;
  compact?: boolean;
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, type = 'info', title, description, compact = false, children, ...props }, ref) => {
    const typeStyles = {
      info: 'bg-primary-50 dark:bg-primary-950 border-primary-200 dark:border-primary-800 text-primary-900 dark:text-primary-200',
      success: 'bg-accent-50 dark:bg-accent-950 border-accent-200 dark:border-accent-800 text-accent-900 dark:text-accent-200',
      warning: 'bg-warning-50 dark:bg-warning-950 border-warning-200 dark:border-warning-800 text-warning-900 dark:text-warning-200',
      error: 'bg-danger-50 dark:bg-danger-950 border-danger-200 dark:border-danger-800 text-danger-900 dark:text-danger-200',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'border rounded-xl',
          compact ? 'p-3' : 'p-4',
          typeStyles[type],
          className
        )}
        {...props}
      >
        {title && <h4 className="font-semibold mb-1">{title}</h4>}
        {description && <p className="text-sm">{description}</p>}
        {children}
      </div>
    );
  }
);

Alert.displayName = 'Alert';

export { Alert };
