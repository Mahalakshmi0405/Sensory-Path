import { FaSearch, FaFilter, FaTrophy, FaChevronRight } from 'react-icons/fa';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import ProgressBar from '../components/ProgressBar';
import { childrenData } from '../data/children';
import { motion } from 'framer-motion';

export default function Profiles() {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Child Profiles</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage and track progress for all assigned children.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name or diagnosis..." 
              className="w-full pl-11 pr-4 py-2.5 bg-white dark:bg-darkcard border border-slate-200 dark:border-slate-700 rounded-full focus:ring-2 focus:ring-primary/20 outline-none text-sm"
            />
          </div>
          <Button variant="outline" className="px-4 py-2.5 rounded-full"><FaFilter /></Button>
        </div>
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {childrenData.map((child) => (
          <motion.div key={child.id} variants={item}>
            <Card hover className="h-full flex flex-col items-center text-center">
              <div className="relative mb-4">
                <img src={child.avatar} alt={child.name} className="w-24 h-24 rounded-full border-4 border-slate-50 dark:border-slate-800 shadow-md" />
                <div className="absolute -bottom-2 -right-2 bg-yellow-400 rounded-full p-2 border-2 border-white dark:border-darkcard shadow-sm">
                  <FaTrophy className="text-white text-xs" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{child.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{child.age} years old • {child.diagnosis}</p>
              
              <div className="w-full mb-4">
                <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  <span>Overall Progress</span>
                  <span>{child.progress}%</span>
                </div>
                <ProgressBar progress={child.progress} colorClass={child.progress > 70 ? 'bg-success' : 'bg-warning'} />
              </div>

              <div className="flex flex-wrap justify-center gap-2 mb-6">
                <Badge variant="primary">Fine Motor</Badge>
                <Badge variant="secondary">Sensory</Badge>
              </div>

              <Button variant="outline" className="w-full mt-auto group">
                View Profile <FaChevronRight className="ml-2 text-xs group-hover:translate-x-1 transition-transform" />
              </Button>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
