import React from 'react';
import { cn } from '@/utils';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helper?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helper, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            {label}
            {props.required && <span className="text-danger-600 ml-1">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          className={cn(
            'w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg',
            'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50',
            'placeholder-slate-600 dark:placeholder-slate-400',
            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
            'disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50',
            'transition-colors resize-vertical',
            error && 'border-danger-500 focus:ring-danger-500',
            className
          )}
          {...props}
        />
        {error && <p className="text-sm text-danger-600 mt-1">{error}</p>}
        {helper && !error && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{helper}</p>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export { Textarea };
