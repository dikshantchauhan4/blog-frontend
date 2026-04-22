import {
  FiBookOpen,
  FiEdit3,
  FiFileText,
  FiHome,
  FiLogOut,
  FiSettings,
  FiShield,
  FiUsers,
} from 'react-icons/fi';
import { getPermissions } from '../lib/permissions';
import { RoleBadge } from './Badges';

const navItems = [
  { id: 'home', label: 'Home', icon: FiHome },
  { id: 'create', label: 'Create Blog', icon: FiEdit3 },
  { id: 'blogs', label: 'All Blogs', icon: FiFileText },
  { id: 'users', label: 'Users', icon: FiUsers, permission: 'canManageUsers' },
  { id: 'settings', label: 'Settings', icon: FiSettings },
];

export default function Layout({ children, route, user, onNavigate, onLogout }) {
  const permissions = getPermissions(user);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-950 dark:bg-slate-950 dark:text-white">
      <aside className="fixed inset-x-0 top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 lg:inset-y-0 lg:left-0 lg:right-auto lg:w-72 lg:border-b-0 lg:border-r">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 px-4 py-4 lg:block lg:px-5 lg:py-6">
            <button type="button" onClick={() => onNavigate('home')} className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950">
                <FiBookOpen className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-lg font-black leading-tight">Blog Champ</span>
                <span className="hidden text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 sm:block">
                  Editorial Console
                </span>
              </span>
            </button>
            <div className="flex items-center gap-2 lg:hidden">
              <RoleBadge role={user.role} />
              <button
                type="button"
                onClick={onLogout}
                className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-950 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                aria-label="Sign out and show login"
              >
                <FiLogOut className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="hidden px-5 pb-4 lg:block">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ background: user.avatarColor }}
                >
                  {user.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-950 dark:text-white">{user.name}</p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <RoleBadge role={user.role} />
                <FiShield className="h-4 w-4 text-slate-400" />
              </div>
            </div>
          </div>

          <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible lg:px-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const allowed = !item.permission || permissions[item.permission];
              const active = route.name === item.id;

              if (!allowed) {
                return null;
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`flex min-w-fit items-center gap-2 rounded-md px-3 py-2.5 text-sm font-bold transition lg:w-full ${
                    active
                      ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto hidden p-4 lg:block">
            <button
              type="button"
              onClick={onLogout}
              className="flex w-full items-center justify-center gap-2 rounded-md border border-slate-200 px-3 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-950 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <FiLogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </div>
      </aside>

      <main className="px-4 pb-8 pt-36 sm:px-6 lg:ml-72 lg:px-8 lg:pt-8">{children}</main>
    </div>
  );
}
