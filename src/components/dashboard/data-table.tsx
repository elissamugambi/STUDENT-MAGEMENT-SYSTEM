import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface TableData {
  id: string;
  [key: string]: any;
}

interface TableColumn {
  header: string;
  accessor: string;
}

interface DataTableProps {
  title: string;
  columns: TableColumn[];
  data: TableData[];
  actionHref?: string;
  actionLabel?: string;
}

export function DataTable({
  title,
  columns,
  data,
  actionHref,
  actionLabel,
}: DataTableProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{title}</CardTitle>
        {actionHref && (
          <Link href={actionHref}>
            <Button size="sm">{actionLabel || 'View All'}</Button>
          </Link>
        )}
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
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
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="text-center py-6 text-slate-500"
                  >
                    No data available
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
                        {row[col.accessor]}
                      </td>
                    ))}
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
