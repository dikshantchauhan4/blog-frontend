import { FiLock, FiPlus, FiUserCheck } from 'react-icons/fi';
import { RoleBadge } from '../components/Badges';
import { makeId } from '../data/db';
import { getPermissions, roles } from '../lib/permissions';

const avatarColors = ['#2563eb', '#0f766e', '#7c3aed', '#c2410c', '#be123c', '#475569'];

export default function UsersPage({ users, currentUser, onSaveUser, showToast }) {
  const permissions = getPermissions(currentUser);

  if (!permissions.canManageUsers) {
    return (
      <div className="mx-auto max-w-4xl rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-200">
          <FiLock className="h-6 w-6" />
        </span>
        <h1 className="mt-5 text-2xl font-black text-slate-950 dark:text-white">Admin permission required</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          User management is available to admins only. Editors and authors keep access to blog workflows.
        </p>
      </div>
    );
  }

  const addUser = async () => {
    const number = users.length + 1;
    const user = {
      id: makeId('user'),
      name: `Guest Author ${number}`,
      email: `guest.author.${number}@blogchamp.local`,
      role: 'author',
      status: 'active',
      avatarColor: avatarColors[number % avatarColors.length],
      joinedAt: new Date().toISOString(),
    };

    await onSaveUser(user);
    showToast({
      type: 'success',
      title: 'User created',
      message: `${user.name} was added as an author.`,
    });
  };

  const updateUser = async (user, patch) => {
    const nextUser = { ...user, ...patch };
    await onSaveUser(nextUser);
    showToast({
      type: 'success',
      title: 'User updated',
      message: `${nextUser.name} was updated.`,
    });
  };

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-teal-700 dark:text-teal-300">Users</p>
          <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">Manage team access</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
            Change demo roles and statuses before the backend is connected.
          </p>
        </div>
        <button
          type="button"
          onClick={addUser}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-3 text-sm font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
        >
          <FiPlus className="h-4 w-4" />
          Add Author
        </button>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="hidden grid-cols-[1.2fr_0.7fr_0.7fr_0.8fr] gap-4 border-b border-slate-200 px-5 py-3 text-xs font-bold uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400 lg:grid">
          <span>User</span>
          <span>Role</span>
          <span>Status</span>
          <span>Access note</span>
        </div>
        {users.map((user) => (
          <div
            key={user.id}
            className="grid gap-4 border-b border-slate-100 px-5 py-4 last:border-b-0 dark:border-slate-800 lg:grid-cols-[1.2fr_0.7fr_0.7fr_0.8fr] lg:items-center"
          >
            <div className="flex min-w-0 items-center gap-3">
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
                <p className="truncate font-bold text-slate-950 dark:text-white">{user.name}</p>
                <p className="truncate text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <RoleBadge role={user.role} />
              <select
                value={user.role}
                onChange={(event) => updateUser(user, { role: event.target.value })}
                className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {Object.keys(roles).map((role) => (
                  <option key={role} value={role}>
                    {roles[role].label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => updateUser(user, { status: user.status === 'active' ? 'disabled' : 'active' })}
              className={`inline-flex w-fit items-center gap-2 rounded-md px-3 py-2 text-sm font-bold ${
                user.status === 'active'
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <FiUserCheck className="h-4 w-4" />
              {user.status}
            </button>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{roles[user.role]?.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
