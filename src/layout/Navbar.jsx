import { FaBars, FaSearch, FaBell, FaSun, FaMoon } from 'react-icons/fa';
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { therapistsData } from '../data/therapists';
import { notificationsData } from '../data/notifications';
import { motion } from 'framer-motion';

export default function Navbar({ onMenuClick }) {
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const unreadCount = notificationsData.filter(n => !n.read).length;

  return (
    <header className="h-[88px] bg-white/80 dark:bg-darkcard/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-6 md:px-10 z-30 sticky top-0">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
        >
          <FaBars className="text-xl" />
        </button>
        
        <div className="hidden md:block">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            {therapistsData.current.greeting}
          </h2>
          <p className="text-sm text-slate-500 mt-1">Here's what's happening today.</p>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <div className="relative hidden md:block">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search activities, children..." 
            className="pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-full w-72 focus:ring-2 focus:ring-primary/20 dark:text-slate-200 transition-all outline-none text-sm placeholder:text-slate-400"
          />
        </div>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="p-3.5 text-slate-500 bg-slate-50 dark:bg-slate-800 rounded-full hover:text-primary transition-colors"
        >
          {isDark ? <FaSun className="text-lg" /> : <FaMoon className="text-lg" />}
        </motion.button>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-3.5 text-slate-500 bg-slate-50 dark:bg-slate-800 rounded-full hover:text-primary transition-colors"
        >
          <FaBell className="text-lg" />
          {unreadCount > 0 && (
            <span className="absolute top-0 right-0 w-5 h-5 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white dark:border-darkcard">
              {unreadCount}
            </span>
          )}
        </motion.button>

        <img 
          src={therapistsData.current.avatar} 
          alt="Profile" 
          className="w-11 h-11 rounded-full border-2 border-slate-100 dark:border-slate-700 shadow-sm md:hidden" 
        />
      </div>
    </header>
  );
}
