import { FiBell, FiGrid, FiMonitor, FiMoon, FiSliders, FiSun } from 'react-icons/fi';

const themeOptions = [
  { id: 'system', label: 'System', icon: FiMonitor },
  { id: 'light', label: 'Light', icon: FiSun },
  { id: 'dark', label: 'Dark', icon: FiMoon },
];

export default function SettingsPage({ settings, onSettingsChange, showToast }) {
  const updateSettings = async (patch) => {
    const nextSettings = { ...settings, ...patch };
    await onSettingsChange(nextSettings);
    showToast({
      type: 'success',
      title: 'Settings saved',
      message: 'Your preferences were updated.',
    });
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6">
        <p className="text-sm font-bold uppercase text-teal-700 dark:text-teal-300">Settings</p>
        <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">User preferences</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
          Theme defaults to system mode. The rest of these settings are stored in IndexedDB and map to UserSettings later.
        </p>
      </div>

      <div className="grid gap-5">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-slate-100 p-2 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <FiSliders className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-black text-slate-950 dark:text-white">Appearance</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Choose how Blog Champ follows your device.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const active = settings.theme === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => updateSettings({ theme: option.id })}
                  className={`flex items-center gap-3 rounded-lg border p-4 text-left ${
                    active
                      ? 'border-slate-950 bg-slate-950 text-white dark:border-white dark:bg-white dark:text-slate-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-bold">{option.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-slate-100 p-2 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <FiBell className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-black text-slate-950 dark:text-white">Notifications</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Demo preference for approval updates.</p>
            </div>
          </div>
          <label className="mt-5 flex cursor-pointer items-center justify-between rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
            <span>
              <span className="block font-bold text-slate-950 dark:text-white">Email notifications</span>
              <span className="text-sm text-slate-500 dark:text-slate-400">Receive review and publish status changes.</span>
            </span>
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(event) => updateSettings({ emailNotifications: event.target.checked })}
              className="h-5 w-5 accent-slate-950"
            />
          </label>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-slate-100 p-2 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <FiGrid className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-black text-slate-950 dark:text-white">Workspace</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Set dashboard density and first screen.</p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Content density</span>
              <select
                value={settings.contentDensity}
                onChange={(event) => updateSettings({ contentDensity: event.target.value })}
                className="mt-2 w-full rounded-md border border-slate-200 bg-white px-3 py-3 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="comfortable">Comfortable</option>
                <option value="compact">Compact</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Default landing</span>
              <select
                value={settings.defaultLanding}
                onChange={(event) => updateSettings({ defaultLanding: event.target.value })}
                className="mt-2 w-full rounded-md border border-slate-200 bg-white px-3 py-3 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="home">Home</option>
                <option value="blogs">All Blogs</option>
                <option value="create">Create Blog</option>
              </select>
            </label>
          </div>
        </section>
      </div>
    </div>
  );
}
