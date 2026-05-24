import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Users } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.24),_transparent_35%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(168,85,247,0.18),_transparent_30%)]" />

        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-4 py-2 text-sm font-semibold text-primary-200 ring-1 ring-primary-500/20">
                <BookOpen className="h-4 w-4" />
                Built for schools, administrators, and teachers
              </div>

              <h1 className="mt-8 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Modern Student Management made simple.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Track attendance, fees, exams, and student progress from a single polished dashboard designed for schools that need speed, clarity, and better workflows.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link href="/auth/login">
                  <Button variant="primary" size="lg" className="shadow-xl shadow-primary-500/20">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button variant="secondary" size="lg" className="bg-white/10 text-white hover:bg-white/15">
                    Create free account
                  </Button>
                </Link>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:max-w-xl">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.35)]">
                  <span className="inline-flex items-center gap-2 rounded-full bg-slate-800/80 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">
                    <Users className="h-4 w-4" />
                    Attendance sync
                  </span>
                  <p className="mt-4 text-sm leading-6 text-slate-300">
                    Manage daily attendance, automate reports, and keep parents informed with real-time overview cards.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.35)]">
                  <span className="inline-flex items-center gap-2 rounded-full bg-slate-800/80 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">
                    <BookOpen className="h-4 w-4" />
                    Exams & fees
                  </span>
                  <p className="mt-4 text-sm leading-6 text-slate-300">
                    Create exams, collect fees, and review results all in one place with modern dashboards and fast workflows.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl ring-1 ring-white/10 sm:p-10">
              <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-primary-500 via-transparent to-secondary-500 opacity-70" />
              <div className="relative space-y-8">
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20">
                  <p className="text-sm font-medium uppercase tracking-[0.24em] text-primary-300">Admin dashboard</p>
                  <h2 className="mt-4 text-3xl font-semibold text-white">Insights in seconds</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    Quickly review student performance, fee status, and attendance trends from a bright analytics workspace.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-950/70 p-5 ring-1 ring-white/5">
                    <p className="text-sm text-slate-400">Monthly attendance</p>
                    <p className="mt-3 text-3xl font-semibold text-white">98.4%</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/70 p-5 ring-1 ring-white/5">
                    <p className="text-sm text-slate-400">Fees collected</p>
                    <p className="mt-3 text-3xl font-semibold text-white">$24.7K</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
