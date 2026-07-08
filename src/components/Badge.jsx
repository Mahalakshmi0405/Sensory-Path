import clsx from 'clsx';

export default function Badge({ children, variant = 'primary', className }) {
  const variants = {
    primary: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
    success: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
    warning: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    danger: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
    gray: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  };

  return (
    <span className={clsx("px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap", variants[variant], className)}>
      {children}
    </span>
  );
}
