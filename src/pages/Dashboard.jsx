import { FaUsers, FaCheckCircle, FaStar, FaCalendarAlt } from 'react-icons/fa';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import Badge from '../components/Badge';
import { childrenData } from '../data/children';
import { therapistsData } from '../data/therapists';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const stats = therapistsData.current.stats;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={container} 
      initial="hidden" 
      animate="show"
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div variants={item}>
          <StatCard 
            title="Active Children" 
            value={stats.activeChildren} 
            icon={FaUsers} 
            trend="+2 this week" 
            colorClass="text-primary"
            bgClass="bg-indigo-50 dark:bg-indigo-900/20"
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard 
            title="Activities Completed" 
            value={stats.activitiesCompleted} 
            icon={FaCheckCircle} 
            trend="+15% from last week" 
            colorClass="text-success"
            bgClass="bg-green-50 dark:bg-green-900/20"
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard 
            title="Goals Achieved" 
            value={stats.goalsAchieved} 
            icon={FaStar} 
            trend="+8% from last week" 
            colorClass="text-warning"
            bgClass="bg-amber-50 dark:bg-amber-900/20"
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard 
            title="Upcoming Sessions" 
            value={stats.upcomingSessions} 
            icon={FaCalendarAlt} 
            trend="Today" 
            colorClass="text-secondary"
            bgClass="bg-violet-50 dark:bg-violet-900/20"
          />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={item}>
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Recent Children</h3>
              <button className="text-primary text-sm font-medium hover:underline">View all</button>
            </div>
            <div className="space-y-6">
              {childrenData.map((child) => (
                <div key={child.id} className="flex items-center gap-4">
                  <img src={child.avatar} alt={child.name} className="w-12 h-12 rounded-full border-2 border-slate-100 dark:border-slate-800" />
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <p className="font-semibold text-slate-800 dark:text-slate-100">{child.name}</p>
                      <span className="text-sm font-bold text-slate-600 dark:text-slate-300">{child.progress}%</span>
                    </div>
                    <p className="text-xs text-slate-500 mb-2">{child.age} years old • {child.diagnosis}</p>
                    <ProgressBar 
                      progress={child.progress} 
                      colorClass={child.progress > 70 ? 'bg-success' : child.progress > 40 ? 'bg-warning' : 'bg-danger'} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Today's Schedule</h3>
              <button className="text-primary text-sm font-medium hover:underline">View calendar</button>
            </div>
            <div className="space-y-4">
              {childrenData.map((child) => (
                <div key={child.id} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-primary/30 hover:shadow-md transition-all">
                  <div className="w-16 text-xs font-bold text-slate-500 dark:text-slate-400">
                    {child.lastSession.split(', ')[1]}
                  </div>
                  <img src={child.avatar} alt={child.name} className="w-10 h-10 rounded-full" />
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800 dark:text-slate-100">{child.name}</p>
                    <p className="text-xs text-slate-500">Therapy Session</p>
                  </div>
                  <Badge variant={child.status === 'completed' ? 'success' : child.status === 'in-progress' ? 'primary' : 'gray'}>
                    {child.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
