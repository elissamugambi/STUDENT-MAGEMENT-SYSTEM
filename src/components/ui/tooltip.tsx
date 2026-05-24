'use client';

import React from 'react';
import { cn } from '@/utils';

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  position?: 'top' | 'right' | 'bottom' | 'left';
}

export function Tooltip({ content, children, position = 'top' }: TooltipProps) {
  const [visible, setVisible] = React.useState(false);

  const positionClasses = {
    top: 'bottom-full mb-2 left-1/2 -translate-x-1/2',
    right: 'left-full ml-2 top-1/2 -translate-y-1/2',
    bottom: 'top-full mt-2 left-1/2 -translate-x-1/2',
    left: 'right-full mr-2 top-1/2 -translate-y-1/2',
  };

  const arrowClasses = {
    top: 'bottom-0 translate-y-full border-t-slate-700 dark:border-t-slate-600',
    right: 'left-0 -translate-x-full border-r-slate-700 dark:border-r-slate-600',
    bottom: 'top-0 -translate-y-full border-b-slate-700 dark:border-b-slate-600',
    left: 'right-0 translate-x-full border-l-slate-700 dark:border-l-slate-600',
  };

  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
      >
        {children}
      </div>

      {visible && (
        <div
          className={cn(
            'absolute z-50 px-3 py-2 text-sm text-white bg-slate-700 dark:bg-slate-600 rounded-lg whitespace-nowrap pointer-events-none',
            positionClasses[position]
          )}
        >
          {content}
          <div
            className={cn(
              'absolute w-2 h-2 border-4 border-transparent',
              arrowClasses[position]
            )}
          />
        </div>
      )}
    </div>
  );
}
