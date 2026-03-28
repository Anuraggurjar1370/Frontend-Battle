import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Mail, Phone, BookOpen, Send, GraduationCap } from 'lucide-react';

interface AdmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdmissionModal: React.FC<AdmissionModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-mits-maroon/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl glass rounded-[40px] p-8 md:p-10 shadow-2xl border border-white/20 dark:border-white/10 my-8"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-mits-gold" />
            
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 text-gray-400 hover:text-gray-600 transition-all"
            >
              <X size={24} />
            </button>

            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-mits-gold rounded-2xl flex items-center justify-center text-mits-maroon mx-auto mb-4 shadow-xl shadow-mits-gold/20">
                <GraduationCap size={32} />
              </div>
              <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-2">Admission 2026</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-bold uppercase tracking-widest">Start Your Journey with MITS</p>
            </div>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-mits-maroon uppercase tracking-widest dark:text-mits-gold ml-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full pl-12 pr-6 py-3.5 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 focus:ring-2 focus:ring-mits-gold/20 focus:border-mits-gold transition-all outline-none text-gray-800 dark:text-white font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-mits-maroon uppercase tracking-widest dark:text-mits-gold ml-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full pl-12 pr-6 py-3.5 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 focus:ring-2 focus:ring-mits-gold/20 focus:border-mits-gold transition-all outline-none text-gray-800 dark:text-white font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-mits-maroon uppercase tracking-widest dark:text-mits-gold ml-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="tel" 
                    placeholder="+91 98765 43210" 
                    className="w-full pl-12 pr-6 py-3.5 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 focus:ring-2 focus:ring-mits-gold/20 focus:border-mits-gold transition-all outline-none text-gray-800 dark:text-white font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-mits-maroon uppercase tracking-widest dark:text-mits-gold ml-2">Preferred Course</label>
                <div className="relative">
                  <BookOpen className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <select className="w-full pl-12 pr-6 py-3.5 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 focus:ring-2 focus:ring-mits-gold/20 focus:border-mits-gold transition-all outline-none text-gray-800 dark:text-white font-medium appearance-none">
                    <option value="">Select a Course</option>
                    <option value="cse">B.Tech CSE</option>
                    <option value="it">B.Tech IT</option>
                    <option value="ece">B.Tech ECE</option>
                    <option value="me">B.Tech ME</option>
                    <option value="ce">B.Tech Civil</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-black text-mits-maroon uppercase tracking-widest dark:text-mits-gold ml-2">Last Qualification / School Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your school or college name" 
                  className="w-full px-6 py-3.5 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 focus:ring-2 focus:ring-mits-gold/20 focus:border-mits-gold transition-all outline-none text-gray-800 dark:text-white font-medium"
                />
              </div>

              <div className="md:col-span-2 pt-4">
                <button className="w-full py-5 bg-mits-maroon text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-mits-maroon/90 shadow-xl shadow-mits-maroon/20 transition-all text-lg">
                  Submit Application <Send size={20} />
                </button>
              </div>
            </form>

            <p className="mt-6 text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
              By submitting, you agree to our <a href="#" className="text-mits-maroon dark:text-mits-gold hover:underline">Admission Policy</a>
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AdmissionModal;
