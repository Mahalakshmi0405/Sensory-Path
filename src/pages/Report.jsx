import { FaPrint, FaDownload, FaBrain } from 'react-icons/fa';
import Card from '../components/Card';
import Button from '../components/Button';
import { childrenData } from '../data/children';
import { therapistsData } from '../data/therapists';
import { progressData } from '../data/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';

export default function Report() {
  const child = childrenData[0];
  const therapist = therapistsData.current;
  const COLORS = ['#4F46E5', '#22C55E', '#F59E0B', '#7C3AED', '#06B6D4'];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold">Printable Progress Report</h1>
          <p className="text-slate-500">Generated for {child.name}</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <Button variant="outline" className="flex-1 sm:flex-none" onClick={() => window.print()}>
            <FaPrint className="mr-2" /> Print
          </Button>
          <Button className="flex-1 sm:flex-none">
            <FaDownload className="mr-2" /> Download PDF
          </Button>
        </div>
      </div>

      {/* The Printable Area */}
      <div className="bg-white dark:bg-darkcard rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden print:shadow-none print:border-none print:bg-white print:text-black">
        {/* Header */}
        <div className="bg-indigo-50 dark:bg-indigo-900/20 p-8 border-b border-indigo-100 dark:border-indigo-900/30 print:bg-slate-50 print:border-slate-200">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-3 rounded-xl text-white">
                <FaBrain className="text-2xl" />
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-tight text-slate-800 dark:text-slate-100 print:text-black">SensoryPath</h2>
                <p className="text-sm font-medium text-primary print:text-slate-600">Therapy. Learning. Growth.</p>
              </div>
            </div>
            <div className="text-right text-sm">
              <p className="font-semibold text-slate-800 dark:text-slate-200 print:text-black">Report Date</p>
              <p className="text-slate-500">May 20, 2024</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Child & Therapist Info */}
          <div className="grid grid-cols-2 gap-8 mb-10">
            <div>
              <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-3">Patient Information</h3>
              <div className="flex items-center gap-4">
                <img src={child.avatar} alt={child.name} className="w-16 h-16 rounded-full border-2 border-slate-100 print:border-slate-300" />
                <div>
                  <p className="font-bold text-lg">{child.name}</p>
                  <p className="text-sm text-slate-500">{child.age} years old • {child.diagnosis}</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-3">Therapist Information</h3>
              <div className="flex items-center gap-4">
                <img src={therapist.avatar} alt={therapist.name} className="w-16 h-16 rounded-full border-2 border-slate-100 print:border-slate-300" />
                <div>
                  <p className="font-bold text-lg">{therapist.name}</p>
                  <p className="text-sm text-slate-500">{therapist.role}</p>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-slate-100 dark:border-slate-800 my-8 print:border-slate-200" />

          {/* Progress Overview */}
          <h3 className="text-lg font-bold mb-6">Progress Summary</h3>
          <div className="grid grid-cols-3 gap-6 mb-10">
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl text-center print:bg-white print:border print:border-slate-200">
              <p className="text-4xl font-black text-primary mb-2">{progressData.overview.completion}%</p>
              <p className="text-sm font-medium text-slate-500">Activities Completed</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl text-center print:bg-white print:border print:border-slate-200">
              <p className="text-4xl font-black text-success mb-2">{progressData.overview.goalsAchieved}%</p>
              <p className="text-sm font-medium text-slate-500">Goals Achieved</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl text-center print:bg-white print:border print:border-slate-200">
              <p className="text-4xl font-black text-warning mb-2">{progressData.overview.skillsImproved}</p>
              <p className="text-sm font-medium text-slate-500">Skills Improved</p>
            </div>
          </div>

          {/* Chart */}
          <h3 className="text-lg font-bold mb-6">Skill Improvement Breakdown</h3>
          <div className="h-64 mb-10 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progressData.skillImprovement} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={60}>
                  {progressData.skillImprovement.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <hr className="border-slate-100 dark:border-slate-800 my-8 print:border-slate-200" />

          {/* Notes */}
          <h3 className="text-lg font-bold mb-4">Therapist Notes & Recommendations</h3>
          <div className="bg-slate-50 dark:bg-slate-800/30 p-6 rounded-2xl print:bg-white print:p-0">
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:text-black mb-4">
              Alex has shown consistent improvement over the past 4 weeks, particularly in Fine Motor and Cognitive skills. His ability to focus on Shape Sorting and Pattern Matching activities has increased significantly. 
            </p>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:text-black mb-4">
              I recommend continuing the Sensory Play activities at home, especially the Texture ID exercises, to help with his sensory processing goals. He responds very well to positive reinforcement and visual rewards.
            </p>
            <div className="mt-8">
              <p className="font-bold print:text-black">{therapist.name}</p>
              <p className="text-sm text-slate-500">{therapist.role}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
