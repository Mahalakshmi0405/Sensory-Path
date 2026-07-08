import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import Card from '../components/Card';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import { progressData } from '../data/progress';
import { FaTrophy, FaStar, FaFire, FaChartPie, FaCheckCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function ProgressDash() {
  const COLORS = ['#4F46E5', '#22C55E', '#F59E0B', '#7C3AED', '#06B6D4'];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="flex justify-between items-center mb-2">
        <h1 className="text-2xl font-bold">Analytics Overview</h1>
        <select className="bg-white dark:bg-darkcard border border-slate-200 dark:border-slate-700 rounded-full px-4 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer">
          <option>Last 4 Weeks</option>
          <option>Last 3 Months</option>
          <option>Year to Date</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div variants={item}>
          <StatCard title="Activities Completed" value={`${progressData.overview.completion}%`} icon={FaChartPie} colorClass="text-secondary" bgClass="bg-violet-50 dark:bg-violet-900/20" />
        </motion.div>
        <motion.div variants={item}>
          <StatCard title="Goals Achieved" value={`${progressData.overview.goalsAchieved}%`} icon={FaCheckCircle} trend="+5%" colorClass="text-success" bgClass="bg-green-50 dark:bg-green-900/20" />
        </motion.div>
        <motion.div variants={item}>
          <StatCard title="Skills Improved" value={progressData.overview.skillsImproved} icon={FaStar} trend="+3 this month" colorClass="text-primary" bgClass="bg-indigo-50 dark:bg-indigo-900/20" />
        </motion.div>
        <motion.div variants={item}>
          <StatCard title="Current Streak" value={`${progressData.overview.streak} Days`} icon={FaFire} colorClass="text-warning" bgClass="bg-amber-50 dark:bg-amber-900/20" />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={item}>
          <Card className="h-96 flex flex-col">
            <h3 className="text-lg font-bold mb-6">Activity Completion Trend</h3>
            <div className="flex-1 w-full h-full min-h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressData.activityCompletion} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="h-96 flex flex-col">
            <h3 className="text-lg font-bold mb-6">Skill Improvement</h3>
            <div className="flex-1 w-full h-full min-h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={progressData.skillImprovement} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 6, 6]}>
                    {progressData.skillImprovement.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={item}>
        <Card>
          <h3 className="text-lg font-bold mb-6">Recent Achievements</h3>
          <div className="flex flex-wrap gap-4">
            {progressData.achievements.map((achievement) => (
              <div key={achievement.id} className="flex items-center gap-4 p-4 pr-6 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-2xl hover:border-primary/30 transition-all cursor-pointer hover:shadow-md">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-500 flex items-center justify-center shadow-lg shadow-yellow-500/30">
                  <FaTrophy className="text-white text-xl" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-100">{achievement.title}</p>
                  <p className="text-xs text-slate-500">Unlocked 2 days ago</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}


