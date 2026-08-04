'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { AlertCircle, User, Mail, Lock, Sparkles } from 'lucide-react';
import { apiClient } from '@/lib/api-client';
import { validatePasswordStrength } from '@/lib/auth';
import { useAuthStore } from '@/store';

export default function RegisterPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('STUDENT');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const passwordStrength = validatePasswordStrength(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      setFieldErrors({});
      const result = await apiClient.register({ name, email, password, confirmPassword, role });
      if (result?.token && result?.user) {
        login(result.token, result.user);
        const dashboardPath = result.user.role === 'STUDENT' ? '/student-dashboard' : '/admin-dashboard';
        router.push(dashboardPath);
        return;
      }
      router.push('/auth/login');
    } catch (error: any) {
      const resp = error?.response?.data;
      if (resp?.errors && Array.isArray(resp.errors)) {
        const map: Record<string, string> = {};
        resp.errors.forEach((e: any) => {
          if (e.field) map[e.field] = e.message;
        });
        setFieldErrors(map);
        const msgs = resp.errors.map((e: any) => (e.field ? `${e.field}: ${e.message}` : e.message)).join(' — ');
        setError(msgs || resp.message || 'Registration failed. Please check the form.');
      } else if (resp?.message) {
        setError(resp.message);
      } else if (error?.message) {
        setError(error.message);
      } else {
        setError('Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-secondary-900 to-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-secondary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
        <div className="absolute w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ bottom: 0, right: 0 }} />
      </div>

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-secondary-500/50">
            <User size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">EduHub</h1>
          <p className="text-slate-300">Create your account</p>
        </div>

        <Card className="bg-white/10 backdrop-blur-xl border-white/20 shadow-2xl">
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl text-white">Get Started</CardTitle>
            <p className="text-sm text-slate-300">Join EduHub today</p>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-4 rounded-lg border border-danger-200 bg-danger-50 px-4 py-3 text-sm text-danger-700">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">Full Name</label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-3 text-slate-400" />
                  <Input
                    type="text"
                    aria-label="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 bg-slate-100/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 placeholder-slate-600 dark:placeholder-slate-400"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">Email Address</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-3 text-slate-400" />
                  <Input
                    type="email"
                    aria-label="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 bg-slate-100/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 placeholder-slate-600 dark:placeholder-slate-400"
                    required
                    error={fieldErrors.email}
                  />
                </div>
              </div>


              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-200">Password</label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-3 top-3 text-slate-400" />
                    <Input
                      type="password"
                      aria-label="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 bg-slate-100/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 placeholder-slate-600 dark:placeholder-slate-400"
                      required
                      error={fieldErrors.password}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-200">Confirm Password</label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-3 top-3 text-slate-400" />
                    <Input
                      type="password"
                      aria-label="Confirm password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-10 bg-slate-100/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 placeholder-slate-600 dark:placeholder-slate-400"
                      required
                      error={fieldErrors.confirmPassword}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">Register Role</label>
                <Select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="bg-slate-100/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 placeholder-slate-600 dark:placeholder-slate-400"
                  options={[
                    { label: 'Student', value: 'STUDENT' },
                    { label: 'Teacher', value: 'TEACHER' },
                    { label: 'School Admin', value: 'SCHOOL_ADMIN' },
                  ]}
                  required
                  error={fieldErrors.role}
                />
              </div>

              {password ? (
                <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-slate-200">
                      <Sparkles size={16} className="text-secondary-300" />
                      Password strength
                    </div>
                    <span className={`text-sm font-semibold ${passwordStrength.isStrong ? 'text-accent-400' : 'text-warning-400'}`}>
                      {passwordStrength.score}/5
                    </span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/10">
                    <div
                      className={`h-2 rounded-full ${passwordStrength.isStrong ? 'bg-accent-500' : 'bg-warning-500'}`}
                      style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                    />
                  </div>
                  <ul className="mt-3 space-y-1 text-xs text-slate-300">
                    {passwordStrength.feedback.slice(0, 3).map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="bg-secondary-500/20 border border-secondary-500/50 rounded-lg p-3 flex gap-3">
                <AlertCircle size={18} className="text-secondary-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-secondary-200">
                  By signing up, you agree to our Terms of Service and Privacy Policy
                </p>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-secondary-500 to-secondary-600 hover:from-secondary-600 hover:to-secondary-700 h-11 text-white font-semibold"
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </Button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-xs text-slate-400">OR</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            <p className="text-center text-sm text-slate-300">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-secondary-400 hover:text-secondary-300 font-semibold">
                Sign in here
              </Link>
            </p>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-slate-400 mt-6">
          &copy; 2024 EduHub. All rights reserved.
        </p>
      </div>
    </div>
  );
}
