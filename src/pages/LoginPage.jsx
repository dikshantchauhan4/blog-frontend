import { FiArrowRight, FiBookOpen } from 'react-icons/fi';
import { RoleBadge } from '../components/Badges';
import { roles } from '../lib/permissions';

export default function LoginPage({ users, onLogin }) {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col justify-center">
        <div className="mb-8 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950">
            <FiBookOpen className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-3xl font-black leading-none">Blog Champ</h1>
            <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">Choose a demo user to continue</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {users.map((user) => (
            <button
              key={user.id}
              type="button"
              onClick={() => onLogin(user.id)}
              className="group rounded-lg border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ background: user.avatarColor }}
                >
                  {user.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)}
                </span>
                <FiArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-slate-900 dark:group-hover:text-white" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-slate-950 dark:text-white">{user.name}</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <RoleBadge role={user.role} />
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{roles[user.role]?.description}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
