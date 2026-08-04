'use client';

import Link from 'next/link';
import { Mail, Phone, Trash2, Edit, Eye, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TeacherMiniCardProps {
  id: string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  avatar?: string | null;
  qualification?: string | null;
  specialization?: string | null;
  isActive?: boolean;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function TeacherMiniCard({
  id,
  name,
  email,
  phone,
  avatar,
  specialization,
  qualification,
  isActive = true,
  onEdit,
  onDelete,
}: TeacherMiniCardProps) {
  const initials = (name || 'T').split(' ').map(n => n.charAt(0)).join('').toUpperCase();

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-50 to-slate-50 dark:from-primary-950/40 dark:to-slate-900 p-4 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-full bg-primary-200 dark:bg-primary-900 flex items-center justify-center flex-shrink-0 overflow-hidden">
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatar} alt={name ?? 'Teacher'} className="w-full h-full object-cover" />
            ) : (
              <span className="text-sm font-semibold text-primary-900 dark:text-primary-100">{initials}</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-slate-900 dark:text-white truncate">{name ?? 'Unnamed Teacher'}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 truncate">{specialization ?? qualification ?? 'Teacher'}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-success-500' : 'bg-slate-400'}`} />
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{isActive ? 'Active' : 'Inactive'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="p-4 space-y-2 text-sm">
        {email && (
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Mail size={16} className="text-primary-500 flex-shrink-0" />
            <a href={`mailto:${email}`} className="truncate hover:text-primary-600 dark:hover:text-primary-400">
              {email}
            </a>
          </div>
        )}
        {phone && (
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Phone size={16} className="text-primary-500 flex-shrink-0" />
            <a href={`tel:${phone}`} className="truncate hover:text-primary-600 dark:hover:text-primary-400">
              {phone}
            </a>
          </div>
        )}
        {specialization && (
          <div className="flex items-start gap-2 pt-1 border-t border-slate-200 dark:border-slate-700">
            <span className="text-slate-600 dark:text-slate-400 font-medium">Department:</span>
            <span className="text-slate-900 dark:text-white">{specialization}</span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 flex flex-wrap gap-2">
        <Link href={`/admin-dashboard/teachers/${id}`} title="View details">
          <Button
            variant="secondary"
            size="sm"
            className="gap-1 text-xs"
          >
            <Eye size={14} />
            View
          </Button>
        </Link>
        {onEdit && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onEdit(id)}
            className="gap-1 text-xs"
            title="Edit teacher"
          >
            <Edit size={14} />
            Edit
          </Button>
        )}
        <Button
          variant="secondary"
          size="sm"
          className="gap-1 text-xs"
          title="Assign class"
        >
          <BookOpen size={14} />
          Assign
        </Button>
        {email && (
          <a href={`mailto:${email}`} title="Send email">
            <Button
              variant="secondary"
              size="sm"
              className="gap-1 text-xs"
            >
              <Mail size={14} />
              Email
            </Button>
          </a>
        )}
        {onDelete && (
          <Button
            variant="danger"
            size="sm"
            onClick={() => onDelete(id)}
            className="gap-1 text-xs ml-auto"
            title="Delete teacher"
          >
            <Trash2 size={14} />
            Delete
          </Button>
        )}
      </div>
    </div>
  );
}
