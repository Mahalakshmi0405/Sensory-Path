import { FaPlus, FaFilter, FaSearch, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { motion } from 'framer-motion';

export default function Planner() {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const days = ['Mon 20', 'Tue 21', 'Wed 22', 'Thu 23', 'Fri 24', 'Sat 25', 'Sun 26'];
  const hours = ['09 AM', '10 AM', '11 AM', '12 PM', '01 PM', '02 PM', '03 PM'];

  const scheduledActivities = [
    { day: 0, hour: 0, title: 'Color Matching', type: 'Sensory', color: 'bg-primary text-white' },
    { day: 1, hour: 1, title: 'Shape Sorting', type: 'Fine Motor', color: 'bg-success text-white' },
    { day: 2, hour: 3, title: 'Memory Game', type: 'Cognitive', color: 'bg-warning text-white' },
    { day: 3, hour: 2, title: 'Sound Recognition', type: 'Sensory', color: 'bg-secondary text-white' },
    { day: 4, hour: 5, title: 'Puzzle', type: 'Cognitive', color: 'bg-danger text-white' },
  ];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 h-[calc(100vh-140px)] flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl font-bold">Therapy Activity Planner</h1>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search activities..." 
              className="w-full pl-11 pr-4 py-2.5 bg-white dark:bg-darkcard border border-slate-200 dark:border-slate-700 rounded-full focus:ring-2 focus:ring-primary/20 outline-none text-sm"
            />
          </div>
          <Button variant="outline" className="px-4 py-2.5 rounded-full"><FaFilter /></Button>
          <Button className="px-5 py-2.5 rounded-full whitespace-nowrap"><FaPlus className="mr-2" /> Add Activity</Button>
        </div>
      </div>

      <Card className="flex-1 flex flex-col p-0 overflow-hidden" noPadding>
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
          <div className="flex gap-2">
            <button className="px-4 py-1.5 bg-white dark:bg-darkcard border border-slate-200 dark:border-slate-700 rounded-full text-sm font-medium shadow-sm">Week View</button>
            <button className="px-4 py-1.5 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full text-sm font-medium transition-colors">Month View</button>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors"><FaChevronLeft className="text-slate-500" /></button>
            <span className="font-bold text-sm">May 20 - May 26, 2024</span>
            <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors"><FaChevronRight className="text-slate-500" /></button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-white dark:bg-darkcard relative min-w-[800px]">
          <div className="grid grid-cols-8 border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-darkcard z-10 shadow-sm">
            <div className="p-3 border-r border-slate-100 dark:border-slate-800"></div>
            {days.map((day, i) => (
              <div key={i} className="p-3 text-center border-r border-slate-100 dark:border-slate-800">
                <span className={`text-sm font-semibold ${i === 0 ? 'text-primary' : 'text-slate-600 dark:text-slate-400'}`}>{day}</span>
              </div>
            ))}
          </div>

          <div className="relative">
            {hours.map((hour, i) => (
              <div key={i} className="grid grid-cols-8 border-b border-slate-50 dark:border-slate-800/50 h-24 group">
                <div className="p-3 text-xs font-medium text-slate-400 border-r border-slate-100 dark:border-slate-800 text-right">
                  {hour}
                </div>
                {days.map((_, j) => (
                  <div key={j} className="border-r border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer relative">
                    {/* Render scheduled activities */}
                    {scheduledActivities.map((act, index) => {
                      if (act.day === j && act.hour === i) {
                        return (
                          <motion.div 
                            key={index}
                            whileHover={{ scale: 1.02 }}
                            className={`absolute inset-x-2 top-2 bottom-2 rounded-xl p-2 ${act.color} shadow-sm cursor-pointer z-10 flex flex-col justify-between`}
                          >
                            <span className="text-xs font-bold leading-tight block">{act.title}</span>
                            <span className="text-[10px] opacity-80">{act.type}</span>
                          </motion.div>
                        );
                      }
                      return null;
                    })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
