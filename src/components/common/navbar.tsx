'use client';

import { Bell, Settings, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store';

export function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 md:left-64 bg-gradient-to-r from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 border-b border-slate-200 dark:border-slate-700/50 z-30 backdrop-blur-sm bg-white/95 dark:bg-slate-900/95">
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        <div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-400 dark:to-secondary-400 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {user?.name ? `${user.name} • ${user.role.replace(/_/g, ' ')}` : 'Welcome back'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Notification */}
          <div className="relative group">
            <button className="p-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all hover:scale-110">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all hover:scale-110"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Settings */}
          <button className="p-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all hover:scale-110">
            <Settings size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
}
