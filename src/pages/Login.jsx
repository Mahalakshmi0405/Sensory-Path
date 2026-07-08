import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBrain, FaGoogle, FaApple, FaEnvelope, FaLock } from 'react-icons/fa';
import Button from '../components/Button';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex bg-white dark:bg-darkbg">
      {/* Form Side */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 xl:px-32 relative z-10">
        <Link to="/" className="absolute top-8 left-8 md:left-16 lg:left-24 xl:left-32 flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          <FaBrain className="text-primary" /> SensoryPath
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md mx-auto mt-16 lg:mt-0">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">Welcome back</h1>
            <p className="text-slate-500">Please enter your details to sign in.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-primary focus:ring-primary/20 w-4 h-4 cursor-pointer" />
                <span className="text-sm text-slate-600 dark:text-slate-400">Remember me</span>
              </label>
              <a href="#" className="text-sm font-medium text-primary hover:underline">Forgot password?</a>
            </div>

            <Button type="submit" className="w-full py-3.5 text-base">Sign In</Button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white dark:bg-darkbg text-slate-500">Or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <Button variant="outline" className="w-full py-3">
                <FaGoogle className="mr-2 text-red-500" /> Google
              </Button>
              <Button variant="outline" className="w-full py-3">
                <FaApple className="mr-2 text-slate-800 dark:text-white" /> Apple
              </Button>
            </div>
          </div>
          
          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account? <a href="#" className="font-medium text-primary hover:underline">Sign up</a>
          </p>
        </motion.div>
      </div>

      {/* Illustration Side */}
      <div className="hidden lg:flex w-1/2 bg-slate-50 dark:bg-slate-900 items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/5 dark:to-purple-500/5 backdrop-blur-3xl"></div>
        
        {/* Abstract Shapes for Illustration */}
        <div className="relative w-full max-w-lg aspect-square">
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }} 
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl"
          ></motion.div>
          <motion.div 
            animate={{ 
              y: [0, 20, 0],
              rotate: [0, -5, 0]
            }} 
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 right-10 w-72 h-72 bg-secondary/20 rounded-full blur-3xl"
          ></motion.div>
          
          {/* Main Visual */}
          <div className="absolute inset-0 bg-white/40 dark:bg-darkcard/40 backdrop-blur-xl border border-white/50 dark:border-slate-700/50 rounded-[40px] shadow-2xl flex items-center justify-center flex-col p-12 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mb-6 shadow-lg">
              <FaBrain className="text-white text-4xl" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">Empowering Growth</h2>
            <p className="text-slate-600 dark:text-slate-300">SensoryPath helps therapists and parents collaborate to unlock every child's full potential.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
