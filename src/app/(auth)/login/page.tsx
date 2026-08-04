'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginSchema, type LoginFormInputs } from '@/validators';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useAuthStore } from '@/store';

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [isLoading, setIsLoading] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [seedMessage, setSeedMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(LoginSchema),
  });

  const onSubmit = async (data: LoginFormInputs) => {
    setIsLoading(true);
    setError(null);
    setSeedMessage(null);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
      }

      const result = await response.json();
      login(result.token, result.user);
      const dashboardUrl = result.user?.role === 'STUDENT' ? '/student-dashboard' : '/admin-dashboard';
      router.push(dashboardUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSeedDemoData = async () => {
    setIsSeeding(true);
    setError(null);
    setSeedMessage(null);

    try {
      const response = await fetch('/api/health/seed', {
        method: 'POST',
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to load demo data');
      }

      setSeedMessage(result.message || 'Demo data loaded successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load demo data');
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-slate-950 dark:to-slate-900 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Welcome Back</CardTitle>
          <p className="text-center text-slate-500 dark:text-slate-400 text-sm mt-2">
            Sign in to your Student Management account
          </p>
        </CardHeader>

        <CardContent>
          {error && (
            <div className="mb-4 p-3 bg-danger-50 dark:bg-danger-950 text-danger-600 dark:text-danger-400 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              aria-label="Email"
              {...register('email')}
              error={errors.email?.message}
            />

            <Input
              label="Password"
              type="password"
              aria-label="Password"
              {...register('password')}
              error={errors.password?.message}
            />

            <Button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
              isLoading={isLoading}
            >
              Sign In
            </Button>
          </form>

          <div className="mt-6 space-y-3 text-sm">
            <div className="rounded-lg border border-dashed border-primary-300 bg-primary-50/70 p-3 text-primary-700 dark:border-primary-800 dark:bg-primary-950/40 dark:text-primary-300">
              <p className="font-medium">First time here?</p>
              <p className="mt-1 text-sm">Load the built-in demo school data to explore the dashboard quickly.</p>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="mt-3 w-full"
                onClick={handleSeedDemoData}
                isLoading={isSeeding}
              >
                Load demo data
              </Button>
              {seedMessage ? <p className="mt-2 text-xs text-primary-700 dark:text-primary-300">{seedMessage}</p> : null}
            </div>
            <div className="rounded-lg border border-primary-200 bg-primary-50/70 p-3 text-center text-primary-700 dark:border-primary-800 dark:bg-primary-950/40 dark:text-primary-300">
              Demo access: admin@example.com / admin123
            </div>
            <p className="text-center text-slate-600 dark:text-slate-400">
              Don&apos;t have an account?{' '}
              <Link href="/auth/register" className="font-semibold text-primary-600 hover:text-primary-700">
                Sign up
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
