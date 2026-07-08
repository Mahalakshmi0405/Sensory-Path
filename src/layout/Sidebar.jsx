import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaHome, FaCalendarAlt, FaBrain, FaUsers, 
  FaChartLine, FaEnvelope, FaBookOpen, FaCog, FaSignOutAlt 
} from 'react-icons/fa';
import { therapistsData } from '../data/therapists';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: FaHome },
  { name: 'Therapy Activity Planner', path: '/planner', icon: FaCalendarAlt },
  { name: 'Sensory Learning Hub', path: '/hub', icon: FaBrain },
  { name: 'Child Profiles', path: '/profiles', icon: FaUsers },
  { name: 'Progress Dashboard', path: '/progress', icon: FaChartLine },
  { name: 'Messages', path: '/messages', icon: FaEnvelope },
  { name: 'Resources', path: '/resources', icon: FaBookOpen },
  { name: 'Settings', path: '/settings', icon: FaCog },
];

export default function Sidebar({ isOpen, onClose }) {
  const therapist = therapistsData.current;
  
  const sidebarContent = (
    <div className="flex flex-col h-full bg-white dark:bg-darkcard border-r border-slate-100 dark:border-slate-800 w-72 pt-6 shadow-sm">
      <div className="px-6 mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent flex items-center gap-2">
          <div className="bg-primary/10 p-2 rounded-xl text-primary"><FaBrain /></div>
          SensoryPath
        </h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => { if (window.innerWidth < 768) onClose(); }}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 font-medium text-sm
              ${isActive 
                ? 'bg-primary text-white shadow-md shadow-indigo-500/20' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-primary dark:text-slate-400 dark:hover:bg-slate-800'}
            `}
          >
            <item.icon className="text-lg" />
            {item.name}
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 mt-2">
        <div className="flex items-center gap-3 mb-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
          <img src={therapist.avatar} alt={therapist.name} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-700" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">{therapist.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{therapist.role}</p>
          </div>
        </div>
        <button className="flex w-full items-center gap-3 px-4 py-3 text-slate-500 hover:text-danger hover:bg-red-50 dark:hover:bg-red-900/10 rounded-2xl transition-colors font-medium text-sm">
          <FaSignOutAlt className="text-lg" /> Log Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className="fixed inset-y-0 left-0 z-50 md:hidden shadow-2xl shadow-slate-900/10"
          >
            {sidebarContent}
          </motion.aside>
        )}
      </AnimatePresence>

      <aside className="hidden md:block h-screen z-10 sticky top-0">
        {sidebarContent}
      </aside>
    </>
  );
}
