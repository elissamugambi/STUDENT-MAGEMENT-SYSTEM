import React from 'react';
import { cn } from '@/utils';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helper?: string;
  options?: Array<{ label: string; value: string }>;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, helper, options, ...props }, ref) => {
    const hasOptions = Array.isArray(options) && options.length > 0;
    const isDisabled = props.disabled || !hasOptions;
    const ariaLabel = (props as any)['aria-label'] || label || (props as any).name || 'select input';
    const helperText = error ? undefined : helper || (isDisabled ? 'No options available' : undefined);

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            {label}
            {props.required && <span className="text-danger-600 ml-1">*</span>}
          </label>
        )}
        <select
          ref={ref}
          disabled={isDisabled}
          aria-label={ariaLabel}
          aria-disabled={isDisabled}
          title={isDisabled && !hasOptions ? 'No options available' : undefined}
          className={cn(
            'w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg',
            'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50',
            'placeholder-slate-600 dark:placeholder-slate-400',
            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
            'disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50',
            'transition-colors',
            error && 'border-danger-500 focus:ring-danger-500',
            className
          )}
          {...props}
        >
          {options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <p className="text-sm text-danger-600 mt-1">{error}</p>}
        {!error && helperText && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{helperText}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';

export { Select };
