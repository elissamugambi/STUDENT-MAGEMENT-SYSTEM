import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Alert } from '@/components/ui/alert';

interface TableColumn {
  header: string;
  accessor: string;
}

interface DataTableProps<T extends { id: string }> {
  title: string;
  columns: TableColumn[];
  data: T[];
  actionHref?: string;
  actionLabel?: string;
  rowActions?: (row: T) => React.ReactNode;
}

export function DataTable<T extends { id: string }>({
  title,
  columns,
  data,
  actionHref,
  actionLabel,
  rowActions,
}: DataTableProps<T>) {
  const hasActions = Boolean(rowActions);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4 flex-wrap">
        <CardTitle>{title}</CardTitle>
        {actionHref && (
          <Link href={actionHref}>
            <Button size="sm">{actionLabel || 'View All'}</Button>
          </Link>
        )}
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px] md:min-w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                {columns.map((col) => (
                  <th
                    key={col.accessor}
                    className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {col.header}
                  </th>
                ))}
                {hasActions && (
                  <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length + (hasActions ? 1 : 0)}
                    className="py-6"
                  >
                    <Alert type="info" title="No records yet" description="There is no data to display right now. Add a new record to get started." />
                  </td>
                </tr>
              ) : (
                data.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    {columns.map((col) => (
                      <td
                        key={`${row.id}-${col.accessor}`}
                        className="py-3 px-4"
                      >
                        {String((row as Record<string, unknown>)[col.accessor] ?? '')}
                      </td>
                    ))}
                    {hasActions && (
                      <td className="py-3 px-4 space-x-2">
                        {rowActions?.(row)}
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
