import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, FileText, Search, Filter, ChevronRight } from 'lucide-react';

const Academics = () => {
  const [selectedBranch, setSelectedBranch] = useState('CSE');
  const [selectedYear, setSelectedYear] = useState('1st Year');

  const branches = ['CSE', 'IT', 'ME', 'EE', 'CE', 'AI & ML', 'IoT'];
  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

  const resources = [
    { title: 'Scheme of Examination', type: 'PDF', size: '1.2 MB', date: 'Jan 2026' },
    { title: 'Syllabus - Semester I & II', type: 'PDF', size: '2.5 MB', date: 'Dec 2025' },
    { title: 'Academic Calendar 2025-26', type: 'PDF', size: '0.8 MB', date: 'Aug 2025' },
    { title: 'Course Outcomes (COs)', type: 'XLS', size: '0.5 MB', date: 'Feb 2026' },
  ];

  return (
    <section id="academics" className="py-24 bg-gray-50 dark:bg-gray-800/50 transition-colors">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-mits-maroon font-black text-xs uppercase tracking-[0.3em] mb-4 block dark:text-mits-gold"
          >
            Academic Resources
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
          >
            Find Your <span className="text-mits-maroon dark:text-mits-gold">Scheme & Syllabus</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Quickly access the latest academic documents tailored to your branch and year.
          </motion.p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Filters */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-4 md:p-8 mb-12 shadow-xl border border-white/20 dark:border-white/10"
          >
            <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
              <div className="w-full md:w-auto overflow-hidden">
                <h3 className="text-mits-maroon font-bold text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2 dark:text-mits-gold">
                  <Filter size={14} /> Select Branch
                </h3>
                <div className="flex overflow-x-auto no-scrollbar pb-2 gap-2">
                  {branches.map((branch, idx) => (
                    <motion.button
                      key={branch}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => setSelectedBranch(branch)}
                      className={`px-5 py-2 rounded-xl text-[11px] font-bold transition-all whitespace-nowrap shrink-0 ${
                        selectedBranch === branch 
                        ? 'bg-mits-maroon text-white shadow-lg shadow-mits-maroon/20' 
                        : 'bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10'
                      }`}
                    >
                      {branch}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="w-full md:w-auto overflow-hidden">
                <h3 className="text-mits-maroon font-bold text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2 dark:text-mits-gold">
                  <ChevronRight size={14} /> Select Year
                </h3>
                <div className="flex overflow-x-auto no-scrollbar pb-2 gap-2">
                  {years.map((year, idx) => (
                    <motion.button
                      key={year}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => setSelectedYear(year)}
                      className={`px-5 py-2 rounded-xl text-[11px] font-bold transition-all whitespace-nowrap shrink-0 ${
                        selectedYear === year 
                        ? 'bg-mits-maroon text-white shadow-lg shadow-mits-maroon/20' 
                        : 'bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10'
                      }`}
                    >
                      {year}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {resources.map((resource, index) => (
                <motion.div
                  key={`${selectedBranch}-${selectedYear}-${resource.title}`}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ 
                    delay: index * 0.05,
                    layout: { duration: 0.3 }
                  }}
                  className="group p-6 rounded-3xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:shadow-2xl hover:shadow-mits-maroon/10 transition-all flex items-center justify-between"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center text-mits-maroon dark:text-mits-gold group-hover:bg-mits-maroon group-hover:text-white transition-all duration-300">
                      <FileText size={28} />
                    </div>
                    <div>
                      <h4 className="text-gray-900 dark:text-white font-bold text-lg mb-1 group-hover:text-mits-maroon dark:group-hover:text-mits-gold transition-colors">
                        {resource.title}
                      </h4>
                      <div className="flex gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        <span>{resource.type}</span>
                        <span>{resource.size}</span>
                        <span>Updated: {resource.date}</span>
                      </div>
                    </div>
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-4 rounded-2xl bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white hover:bg-mits-maroon hover:text-white transition-all shadow-lg hover:shadow-mits-maroon/20"
                  >
                    <Download size={20} />
                  </motion.button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Academics;
