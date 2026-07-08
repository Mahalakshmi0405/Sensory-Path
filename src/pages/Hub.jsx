import { FaBrain, FaPalette, FaShapes, FaEye, FaMusic, FaHandPaper, FaPuzzlePiece, FaFont, FaSortNumericUp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Card from '../components/Card';

export default function Hub() {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1 }
  };

  const activities = [
    { id: 1, title: 'Color Matching', icon: FaPalette, desc: 'Match vibrant colors', gradient: 'from-blue-400 to-indigo-500' },
    { id: 2, title: 'Shape Sorting', icon: FaShapes, desc: 'Identify geometric shapes', gradient: 'from-emerald-400 to-teal-500' },
    { id: 3, title: 'Memory Game', icon: FaBrain, desc: 'Enhance cognitive memory', gradient: 'from-amber-400 to-orange-500' },
    { id: 4, title: 'Sound Recognition', icon: FaMusic, desc: 'Identify everyday sounds', gradient: 'from-fuchsia-400 to-purple-500' },
    { id: 5, title: 'Visual Tracking', icon: FaEye, desc: 'Follow moving objects', gradient: 'from-cyan-400 to-blue-500' },
    { id: 6, title: 'Texture ID', icon: FaHandPaper, desc: 'Recognize tactile textures', gradient: 'from-rose-400 to-red-500' },
    { id: 7, title: 'Pattern Matching', icon: FaPuzzlePiece, desc: 'Find repeating patterns', gradient: 'from-lime-400 to-green-500' },
    { id: 8, title: 'Alphabet Match', icon: FaFont, desc: 'Learn ABCs playfully', gradient: 'from-indigo-400 to-violet-500' },
    { id: 9, title: 'Number Match', icon: FaSortNumericUp, desc: 'Count and match numbers', gradient: 'from-orange-400 to-red-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Sensory Learning Hub</h1>
        <p className="text-slate-500 dark:text-slate-400">Interactive games and exercises designed for sensory and cognitive development.</p>
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {activities.map((act) => (
          <motion.div key={act.id} variants={item}>
            <Card hover className="h-full flex flex-col items-center justify-center text-center p-8 group cursor-pointer border border-slate-100 dark:border-slate-800 hover:border-transparent transition-all">
              <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${act.gradient} p-0.5 mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                <div className="w-full h-full bg-white dark:bg-darkcard rounded-full flex items-center justify-center">
                  <act.icon className={`text-4xl text-transparent bg-clip-text bg-gradient-to-br ${act.gradient}`} style={{ fill: "url(#grad)" }} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{act.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{act.desc}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* SVG Definitions for Icon Gradients */}
      <svg width="0" height="0">
        <linearGradient id="grad" x1="100%" y1="100%" x2="0%" y2="0%">
          <stop stopColor="#4F46E5" offset="0%" />
          <stop stopColor="#7C3AED" offset="100%" />
        </linearGradient>
      </svg>
    </div>
  );
}
