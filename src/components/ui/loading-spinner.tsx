'use client';

import React from 'react';
import { cn } from '@/utils';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  fullScreen?: boolean;
}

export function LoadingSpinner({
  size = 'md',
  text,
  fullScreen = false,
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  const containerClasses = fullScreen
    ? 'fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm'
    : 'flex items-center justify-center';

  return (
    <div className={containerClasses}>
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white/90 px-6 py-5 shadow-lg dark:border-slate-800 dark:bg-slate-900/90">
        <Loader2
          className={cn('animate-spin text-primary-600', sizeClasses[size])}
        />
        {text && <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{text}</p>}
      </div>
    </div>
  );
}
