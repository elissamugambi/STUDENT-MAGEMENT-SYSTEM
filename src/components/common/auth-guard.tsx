'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { apiClient } from '@/lib/api-client';
import { useAuthStore } from '@/store';
import { UserRole } from '@/types';

interface AuthGuardProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isReady, setIsReady] = useState(false);
  const setUser = useAuthStore((state) => state.setUser);

  useEffect(() => {
    let mounted = true;

    const verifySession = async () => {
      try {
        const result = await apiClient.getCurrentUser();
        const currentUser = result?.user ?? result?.data?.user;

        if (!currentUser) {
          throw new Error('Unauthorized');
        }

        setUser(currentUser);

        if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
          const fallbackPath = currentUser.role === 'STUDENT' ? '/student-dashboard' : '/admin-dashboard';
          router.replace(fallbackPath);
          return;
        }
      } catch {
        router.replace('/auth/login');
        return;
      } finally {
        if (mounted) setIsReady(true);
      }
    };

    verifySession();

    return () => {
      mounted = false;
    };
  }, [allowedRoles, pathname, router, setUser]);

  if (!isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
        <LoadingSpinner size="lg" text="Checking access" />
      </div>
    );
  }

  return <>{children}</>;
}
