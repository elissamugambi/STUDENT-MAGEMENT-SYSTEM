import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { cn } from '@/utils';

interface FeedbackBannerProps {
  message?: string;
  title?: string;
  type?: 'success' | 'error' | 'info';
  onDismiss?: () => void;
}

export function FeedbackBanner({ message, title, type = 'info', onDismiss }: FeedbackBannerProps) {
  if (!message) return null;

  const styles = {
    success: 'border-accent-200 bg-accent-50 text-accent-900 dark:border-accent-800 dark:bg-accent-950/40 dark:text-accent-200',
    error: 'border-danger-200 bg-danger-50 text-danger-900 dark:border-danger-800 dark:bg-danger-950/40 dark:text-danger-200',
    info: 'border-primary-200 bg-primary-50 text-primary-900 dark:border-primary-800 dark:bg-primary-950/40 dark:text-primary-200',
  };

  const icons = {
    success: <CheckCircle2 size={18} className="mt-0.5" />,
    error: <AlertCircle size={18} className="mt-0.5" />,
    info: <Info size={18} className="mt-0.5" />,
  };

  return (
    <div className={cn('flex items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-sm', styles[type])}>
      <div className="shrink-0">{icons[type]}</div>
      <div className="flex-1">
        {title ? <p className="font-semibold">{title}</p> : null}
        <p className="text-sm leading-6">{message}</p>
      </div>
      {onDismiss ? (
        <button className="text-sm font-medium opacity-80 transition hover:opacity-100" onClick={onDismiss}>
          Dismiss
        </button>
      ) : null}
    </div>
  );
}
