import React from 'react';
import { cn } from '@/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-md bg-slate-200 dark:bg-slate-700',
        className
      )}
      {...props}
    />
  );
}

export function SkeletonText() {
  return (
    <div className="space-y-2">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="space-y-4 p-4 border rounded-lg border-slate-200 dark:border-slate-700">
      <Skeleton className="h-12 w-12 rounded-lg" />
      <Skeleton className="h-6 w-2/3" />
      <SkeletonText />
    </div>
  );
}
