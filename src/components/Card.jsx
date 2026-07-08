import { motion } from 'framer-motion';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function Card({ children, className, noPadding = false, hover = false, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={hover ? { scale: 1.02 } : {}}
      className={twMerge(
        clsx(
          "bg-white dark:bg-darkcard rounded-[24px] shadow-sm border border-slate-100 dark:border-slate-800/60 overflow-hidden transition-colors",
          !noPadding && "p-6 md:p-8",
          className
        )
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
