import { FaTrophy, FaUpload, FaCheckCircle, FaRegCircle } from 'react-icons/fa';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { childrenData } from '../data/children';
import { activitiesData } from '../data/activities';
import { motion } from 'framer-motion';

export default function ParentDash() {
  const child = childrenData[0]; // Assuming parent of the first child for demo
  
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
      <motion.div variants={item}>
        <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-6 md:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg shadow-primary/20">
          <div className="flex items-center gap-6">
            <img src={child.avatar} alt={child.name} className="w-20 h-20 rounded-full border-4 border-white/30" />
            <div>
              <h2 className="text-2xl font-bold">{child.name}</h2>
              <p className="text-white/80">{child.age} years old • {child.diagnosis}</p>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-end gap-3">
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-2xl backdrop-blur-md">
              <FaTrophy className="text-yellow-300 text-xl" />
              <span className="font-bold text-xl">250 Points</span>
            </div>
            <Button variant="ghost" className="text-white bg-white/10 hover:bg-white/20 border-none">
              View Full Profile
            </Button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <motion.div variants={item}>
            <Card>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Today's Activities</h3>
                <button className="text-primary text-sm font-medium hover:underline">View all</button>
              </div>
              <div className="space-y-4">
                {activitiesData.map(activity => (
                  <div key={activity.id} className="flex items-start gap-4 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <button className="mt-1 flex-shrink-0 text-xl">
                      {activity.status === 'Completed' ? 
                        <FaCheckCircle className="text-success" /> : 
                        <FaRegCircle className="text-slate-300 dark:text-slate-600" />
                      }
                    </button>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-800 dark:text-slate-100">{activity.title}</p>
                      <p className="text-sm text-slate-500 mb-2">{activity.category}</p>
                    </div>
                    <Badge variant={
                      activity.status === 'Completed' ? 'success' : 
                      activity.status === 'In Progress' ? 'primary' : 'gray'
                    }>
                      {activity.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        <div className="space-y-6">
          <motion.div variants={item}>
            <Card className="bg-slate-50 dark:bg-slate-800/30">
              <h3 className="text-lg font-bold mb-4">Record Home Practice</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                How did {child.name.split(' ')[0]} do today? Add your notes or upload a photo/video.
              </p>
              <textarea 
                className="w-full bg-white dark:bg-darkcard border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none resize-none mb-4"
                rows="4"
                placeholder="Write your notes here..."
              ></textarea>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 py-2 text-sm gap-2">
                  <FaUpload /> Photo
                </Button>
                <Button className="flex-1 py-2 text-sm">Save Notes</Button>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card>
              <h3 className="text-lg font-bold mb-4">Therapist Feedback</h3>
              <div className="flex gap-4 mb-4">
                <img src="https://i.pravatar.cc/150?u=7" alt="Therapist" className="w-10 h-10 rounded-full" />
                <div>
                  <p className="font-semibold text-sm">Dr. Sarah Johnson</p>
                  <p className="text-xs text-slate-500">May 18, 2024</p>
                </div>
              </div>
              <div className="bg-indigo-50 dark:bg-indigo-900/10 p-4 rounded-2xl">
                <p className="text-sm text-slate-700 dark:text-slate-300 italic">
                  "Great progress with fine motor skills! Keep encouraging him at home with the shape sorting activity. 😊"
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
