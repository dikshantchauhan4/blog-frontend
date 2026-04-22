import { FiCheckCircle, FiInfo, FiX } from 'react-icons/fi';

export default function Toast({ toast, onClose }) {
  if (!toast) {
    return null;
  }

  const Icon = toast.type === 'success' ? FiCheckCircle : FiInfo;

  return (
    <div className="fixed right-4 top-4 z-50 flex max-w-sm items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-700 dark:bg-slate-900">
      <Icon className="mt-0.5 h-5 w-5 text-emerald-600 dark:text-emerald-300" />
      <div>
        <p className="text-sm font-semibold text-slate-950 dark:text-white">{toast.title}</p>
        {toast.message ? <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{toast.message}</p> : null}
      </div>
      <button
        type="button"
        onClick={onClose}
        className="ml-2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
        aria-label="Dismiss notification"
      >
        <FiX className="h-4 w-4" />
      </button>
    </div>
  );
}
