'use client';

import { AlertTriangle, Home } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
      </div>

      <div className="relative w-full max-w-lg text-center">
        <div className="text-9xl font-bold bg-gradient-to-r from-secondary-400 to-primary-400 bg-clip-text text-transparent mb-6">
          500
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Something went wrong</h1>
        <p className="text-slate-300 mb-6">
          An unexpected error occurred while loading this page. Try refreshing or head back to the home page.
        </p>

        <Card className="bg-white/10 backdrop-blur-xl border-white/20 mx-auto mb-6">
          <CardContent className="p-6 text-left">
            <div className="flex items-start gap-4 mb-4">
              <AlertTriangle size={24} className="text-warning-400 flex-shrink-0 mt-1" />
              <div>
                <p className="text-white font-semibold mb-1">Error details</p>
                <p className="text-slate-300 text-sm break-words">{error?.message}</p>
              </div>
            </div>
            <button
              onClick={reset}
              className="inline-flex items-center justify-center w-full rounded-lg bg-primary-600 px-4 py-2 text-white font-semibold hover:bg-primary-700 transition"
            >
              Try again
            </button>
          </CardContent>
        </Card>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-primary-300 hover:text-primary-200"
        >
          <Home size={18} /> Back to Home
        </Link>
      </div>
    </div>
  );
}
