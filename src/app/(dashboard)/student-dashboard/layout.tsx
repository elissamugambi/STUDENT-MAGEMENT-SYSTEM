'use client';

import { AuthGuard } from '@/components/common/auth-guard';
import { Sidebar } from '@/components/common/sidebar';
import { Navbar } from '@/components/common/navbar';
import { UserRole } from '@/types';

const studentRoles: UserRole[] = ['STUDENT'];

export default function StudentDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard allowedRoles={studentRoles}>
      <div className="flex h-screen bg-slate-50 dark:bg-slate-950">
        <Sidebar />
        <div className="flex-1 flex flex-col md:ml-64">
          <Navbar />
          <main className="flex-1 overflow-auto pt-20 md:pt-16">
            <div className="p-6 md:p-8">{children}</div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
