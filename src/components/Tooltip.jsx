export default function Tooltip({ label, children, align = 'center' }) {
  const alignment = {
    left: 'left-0',
    center: 'left-1/2 -translate-x-1/2',
    right: 'right-0',
  }[align];

  return (
    <span className="group relative inline-flex">
      {children}
      <span
        className={`pointer-events-none absolute bottom-full z-40 mb-2 hidden max-w-56 rounded-md bg-slate-950 px-2.5 py-1.5 text-xs font-medium text-white shadow-soft group-hover:block ${alignment}`}
      >
        {label}
      </span>
    </span>
  );
}
