'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, LogOut, User } from 'lucide-react';
import { useAuthStore } from '@/store';

const adminLinks = [
  { title: 'Dashboard', href: '/admin-dashboard', icon: '📊' },
  { title: 'Students', href: '/admin-dashboard/students', icon: '👨‍🎓' },
  { title: 'Teachers', href: '/admin-dashboard/teachers', icon: '👨‍🏫' },
  { title: 'Classes', href: '/admin-dashboard/classes', icon: '🏫' },
  { title: 'Attendance', href: '/admin-dashboard/attendance', icon: '📋' },
  { title: 'Exams', href: '/admin-dashboard/exams', icon: '📝' },
  { title: 'Fees', href: '/admin-dashboard/fees', icon: '💰' },
  { title: 'Notices', href: '/admin-dashboard/notices', icon: '📢' },
  { title: 'Reports', href: '/admin-dashboard/reports', icon: '📈' },
];

const studentLinks = [
  { title: 'Dashboard', href: '/student-dashboard', icon: '🎓' },
];

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const authUser = useAuthStore((state) => state.user);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const isStudentRoute = pathname?.startsWith('/student-dashboard');
  const links = isStudentRoute
    ? studentLinks
    : authUser?.role === 'TEACHER'
    ? adminLinks.filter((link) => link.title !== 'Teachers')
    : adminLinks;

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      logout();
      router.push('/auth/login');
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="fixed top-4 left-4 z-50 md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 border-r border-slate-200 dark:border-slate-700/50 transform transition-transform md:translate-x-0 z-40 shadow-lg ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-950/30 dark:to-secondary-950/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">E</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary-600 dark:text-primary-400">EduHub</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Management</p>
            </div>
          </div>
        </div>

        <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100vh-140px)]">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 group ${
                pathname === link.href
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold shadow-lg shadow-primary-500/30'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50'
              }`}
            >
              <span className="text-xl mr-3 group-hover:scale-110 transition-transform">{link.icon}</span>
              {link.title}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-4 left-4 right-4 space-y-2 border-t border-slate-200 dark:border-slate-700 pt-4">
          <button className="w-full flex items-center px-4 py-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all hover:scale-[1.02]">
            <User size={18} className="mr-3" />
            <span className="text-sm font-medium">Profile</span>
          </button>
          <Button
            variant="danger"
            className="w-full justify-start"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            <LogOut size={18} className="mr-3" />
            <span className="text-sm font-medium">{isLoggingOut ? 'Signing out…' : 'Logout'}</span>
          </Button>
        </div>
      </aside>

      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
