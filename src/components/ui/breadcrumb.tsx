'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <ChevronRight size={16} className="text-slate-400" />
          )}
          {item.href ? (
            <a
              href={item.href}
              className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
            >
              {item.label}
            </a>
          ) : (
            <span className="text-sm text-slate-600 dark:text-slate-400">
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
