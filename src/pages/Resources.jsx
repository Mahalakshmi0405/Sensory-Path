import { FaSearch, FaFilePdf, FaVideo, FaBookOpen, FaDownload, FaPlay } from 'react-icons/fa';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';
import { resourcesData } from '../data/resources';
import { motion } from 'framer-motion';

export default function Resources() {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const categories = ['All', 'Therapy', 'Guides', 'Parenting', 'Activities'];

  const getIcon = (type) => {
    switch(type) {
      case 'PDF': return <FaFilePdf className="text-danger text-3xl" />;
      case 'Video': return <FaVideo className="text-secondary text-3xl" />;
      case 'Article': return <FaBookOpen className="text-primary text-3xl" />;
      default: return <FaBookOpen className="text-slate-400 text-3xl" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Resources</h1>
          <p className="text-slate-500 dark:text-slate-400">Library of materials for therapy and home practice.</p>
        </div>
        <div className="relative w-full md:w-72">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search resources..." 
            className="w-full pl-11 pr-4 py-2.5 bg-white dark:bg-darkcard border border-slate-200 dark:border-slate-700 rounded-full focus:ring-2 focus:ring-primary/20 outline-none text-sm"
          />
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat, i) => (
          <button 
            key={i}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              i === 0 
                ? 'bg-primary text-white shadow-sm shadow-indigo-500/30' 
                : 'bg-white dark:bg-darkcard border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resourcesData.map((res) => (
          <motion.div key={res.id} variants={item}>
            <Card hover className="flex flex-col h-full">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                  {getIcon(res.type)}
                </div>
                <Badge variant="gray">{res.category}</Badge>
              </div>
              <h3 className="text-lg font-bold mb-2">{res.title}</h3>
              <p className="text-sm text-slate-500 mb-6">{res.type} • {res.size}</p>
              
              <div className="mt-auto">
                <Button variant="outline" className="w-full">
                  {res.type === 'Video' ? <><FaPlay className="mr-2 text-xs" /> Watch Video</> : <><FaDownload className="mr-2 text-xs" /> Download {res.type}</>}
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
