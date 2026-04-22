import { roles, statusMeta } from '../lib/permissions';

export function RoleBadge({ role }) {
  const color = {
    admin: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200',
    editor: 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-200',
    author: 'bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200',
  }[role];

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${color}`}>
      {roles[role]?.label || role}
    </span>
  );
}

export function StatusBadge({ status }) {
  const meta = statusMeta[status];

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${meta?.className || ''}`}>
      {meta?.label || status}
    </span>
  );
}
