import Card from './Card';
import { motion } from 'framer-motion';

export default function StatCard({ title, value, icon: Icon, trend, colorClass = "text-primary", bgClass = "bg-indigo-50 dark:bg-indigo-900/20" }) {
  return (
    <Card className="flex items-center gap-5 hover:shadow-md transition-shadow duration-300">
      <div className={`p-4 rounded-2xl ${bgClass} ${colorClass}`}>
        <Icon className="text-3xl" />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{title}</p>
        <div className="flex items-end gap-3">
          <motion.h3 
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            className="text-3xl font-bold text-slate-800 dark:text-slate-100"
          >
            {value}
          </motion.h3>
          {trend && (
            <span className={`text-sm font-medium mb-1 ${trend.startsWith('+') ? 'text-success' : 'text-danger'}`}>
              {trend}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
