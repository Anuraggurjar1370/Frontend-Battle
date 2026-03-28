import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Lock, LogIn, ShieldCheck } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-mits-maroon/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md glass rounded-[40px] p-10 shadow-2xl border border-white/20 dark:border-white/10 overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-mits-maroon" />
            
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 text-gray-400 hover:text-gray-600 transition-all"
            >
              <X size={24} />
            </button>

            <div className="text-center mb-10">
              <div className="w-20 h-20 bg-mits-maroon rounded-3xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-mits-maroon/20">
                <ShieldCheck size={40} />
              </div>
              <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-2">Student Dashboard</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-bold uppercase tracking-widest">Access Your Academic Dashboard</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-mits-maroon uppercase tracking-widest dark:text-mits-gold ml-2">User ID / Enrollment No.</label>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    type="text" 
                    placeholder="e.g. 0101CS221001" 
                    className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 focus:ring-2 focus:ring-mits-maroon/20 focus:border-mits-maroon transition-all outline-none text-gray-800 dark:text-white font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-mits-maroon uppercase tracking-widest dark:text-mits-gold ml-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 focus:ring-2 focus:ring-mits-maroon/20 focus:border-mits-maroon transition-all outline-none text-gray-800 dark:text-white font-medium"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between px-2">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-mits-maroon focus:ring-mits-maroon" />
                  <span className="text-xs font-bold text-gray-500 group-hover:text-gray-700 transition-colors">Remember Me</span>
                </label>
                <a href="#" className="text-xs font-bold text-mits-maroon dark:text-mits-gold hover:underline">Forgot Password?</a>
              </div>

              <button className="w-full py-5 bg-mits-maroon text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-mits-maroon/90 shadow-xl shadow-mits-maroon/20 transition-all text-lg">
                Login to Portal <LogIn size={20} />
              </button>
            </form>

            <div className="mt-10 pt-8 border-t border-gray-100 dark:border-white/5 text-center">
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
                New Student? <a href="#" className="text-mits-maroon dark:text-mits-gold hover:underline ml-1">Contact Registrar Office</a>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;
