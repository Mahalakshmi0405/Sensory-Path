import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBrain, FaArrowRight, FaCheckCircle, FaBars, FaTimes } from 'react-icons/fa';
import Button from '../components/Button';
import { useState } from 'react';

export default function Landing() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-200">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-darkcard/80 backdrop-blur-xl z-50 border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            <FaBrain className="text-primary" /> SensoryPath
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-4">
            <Link to="/login"><Button variant="ghost">Log in</Button></Link>
            <Link to="/login"><Button>Get Started</Button></Link>
          </div>

          {/* Mobile Hamburger */}
          <button 
            className="md:hidden text-2xl text-slate-600 dark:text-slate-300 p-2" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white dark:bg-darkcard border-b border-slate-100 dark:border-slate-800 p-6 flex flex-col gap-4 shadow-xl">
            <Link to="/login" onClick={() => setIsMenuOpen(false)}>
              <Button variant="outline" className="w-full">Log in</Button>
            </Link>
            <Link to="/login" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full">Get Started</Button>
            </Link>
          </div>
        )}
      </nav>

      <main className="pt-32 pb-20">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-6 text-center py-20">
          <motion.div initial="hidden" animate="show" variants={staggerContainer} className="max-w-4xl mx-auto space-y-8">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-primary font-medium text-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary"></span>
              The #1 Platform for Occupational Therapists
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
              Transform Therapy with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">SensoryPath</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              A premium, comprehensive dashboard for tracking progress, assigning activities, and engaging with parents seamlessly.
            </motion.p>
            <motion.div variants={fadeUp} className="flex justify-center gap-4 pt-4">
              <Link to="/login"><Button className="px-8 py-4 text-lg rounded-full">Start Free Trial <FaArrowRight className="ml-2" /></Button></Link>
              <Button variant="outline" className="px-8 py-4 text-lg rounded-full">Book Demo</Button>
            </motion.div>
          </motion.div>
        </section>

        {/* Features */}
        <section className="py-20 bg-white dark:bg-darkcard">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to succeed</h2>
              <p className="text-slate-500 max-w-2xl mx-auto">Powerful features designed specifically for modern occupational therapy practices.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: 'Interactive Learning Hub', desc: 'Engage children with our suite of sensory and cognitive games.' },
                { title: 'Detailed Analytics', desc: 'Track progress over time with beautiful, easy-to-read charts.' },
                { title: 'Parent Portal', desc: 'Keep parents in the loop with home practice assignments and feedback.' }
              ].map((feat, i) => (
                <div key={i} className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 text-xl">
                    <FaCheckCircle />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
                  <p className="text-slate-500">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6">
            <div className="bg-gradient-to-br from-primary to-secondary rounded-[40px] p-12 md:p-20 text-center text-white shadow-2xl shadow-indigo-500/20">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to transform your practice?</h2>
              <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">Join thousands of therapists who are already using SensoryPath to deliver better care and track progress effortlessly.</p>
              <Link to="/login"><Button className="bg-white text-primary hover:bg-slate-50 px-8 py-4 text-lg rounded-full">Get Started Today</Button></Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white dark:bg-darkcard border-t border-slate-100 dark:border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-500">
          <p>© 2026 SensoryPath. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
