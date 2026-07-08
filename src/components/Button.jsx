import { motion } from 'framer-motion';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function Button({ children, variant = 'primary', className, ...props }) {
  const baseClasses = "inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-indigo-700 focus:ring-primary shadow-sm shadow-indigo-500/30",
    secondary: "bg-secondary text-white hover:bg-violet-700 focus:ring-secondary shadow-sm shadow-violet-500/30",
    outline: "border-2 border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
    ghost: "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
    danger: "bg-danger text-white hover:bg-red-600 focus:ring-danger shadow-sm shadow-red-500/30"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={twMerge(clsx(baseClasses, variants[variant], className))}
      {...props}
    >
      {children}
    </motion.button>
  );
}
