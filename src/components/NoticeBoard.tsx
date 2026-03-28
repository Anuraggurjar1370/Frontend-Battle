import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, FileText, Briefcase, Info, Download, ChevronRight } from 'lucide-react';

const NoticeBoard = () => {
  const [activeTab, setActiveTab] = useState('Academic');

  const tabs = [
    { id: 'Academic', icon: <Info size={16} /> },
    { id: 'Exam', icon: <Calendar size={16} /> },
    { id: 'Placement', icon: <Briefcase size={16} /> },
    { id: 'General', icon: <FileText size={16} /> },
  ];

  const notices = {
    Academic: [
      { date: 'Oct 24, 2025', title: 'Revised Academic Calendar for Odd Semester 2025-26', type: 'PDF' },
      { date: 'Oct 22, 2025', title: 'Registration for NPTEL Courses - Jan 2026 Session', type: 'Link' },
      { date: 'Oct 20, 2025', title: 'List of Open Electives for VI Semester Students', type: 'PDF' },
    ],
    Exam: [
      { date: 'Oct 25, 2025', title: 'End Semester Theory Exam Schedule - Nov/Dec 2025', type: 'PDF' },
      { date: 'Oct 21, 2025', title: 'Guidelines for Practical Examinations', type: 'PDF' },
      { date: 'Oct 18, 2025', title: 'Revaluation Results for June 2025 Exams', type: 'Link' },
    ],
    Placement: [
      { date: 'Oct 26, 2025', title: 'Campus Drive: Google India for 2026 Batch', type: 'Link' },
      { date: 'Oct 23, 2025', title: 'Internship Opportunity: Microsoft Research', type: 'PDF' },
      { date: 'Oct 19, 2025', title: 'Placement Orientation Program for III Year Students', type: 'Link' },
    ],
    General: [
      { date: 'Oct 27, 2025', title: 'Annual Cultural Fest - MITS UTSAV 2026 Dates', type: 'PDF' },
      { date: 'Oct 24, 2025', title: 'Holiday Notice: Diwali Break 2025', type: 'PDF' },
      { date: 'Oct 20, 2025', title: 'Tender Notice for Laboratory Equipment', type: 'PDF' },
    ]
  };

  return (
    <section className="py-24 bg-mits-bg">
      <div className="container mx-auto px-4">
        <div className="glass rounded-[3rem] p-8 md:p-12 shadow-2xl overflow-hidden relative">
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-mits-maroon/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          
          <div className="flex flex-col lg:flex-row gap-12 relative z-10">
            {/* Left Side: Header & Tabs */}
            <div className="lg:w-1/3">
              <h2 className="text-mits-maroon font-bold text-sm uppercase tracking-widest mb-4">Stay Informed</h2>
              <h3 className="text-4xl font-bold text-gray-900 mb-8">Smart <span className="text-mits-maroon">Notice Board</span></h3>
              
              <div className="flex flex-col gap-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-between p-4 rounded-2xl font-bold transition-all ${
                      activeTab === tab.id 
                        ? 'bg-mits-maroon text-white shadow-xl shadow-mits-maroon/20 translate-x-2' 
                        : 'bg-white/50 text-gray-500 hover:bg-white hover:text-mits-maroon'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {tab.icon}
                      {tab.id}
                    </div>
                    <ChevronRight size={18} className={activeTab === tab.id ? 'opacity-100' : 'opacity-0'} />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Side: Content */}
            <div className="lg:w-2/3">
              <div className="bg-white/40 rounded-3xl p-6 md:p-8 min-h-[400px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    {notices[activeTab as keyof typeof notices].map((notice, i) => (
                      <div 
                        key={i} 
                        className="group flex items-center justify-between p-5 rounded-2xl bg-white hover:bg-mits-maroon hover:text-white transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer"
                      >
                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                          <div className="text-[10px] font-black uppercase tracking-widest text-mits-maroon group-hover:text-white/80 bg-mits-maroon/10 group-hover:bg-white/20 px-3 py-1 rounded-full w-fit">
                            {notice.date}
                          </div>
                          <h4 className="font-bold text-gray-800 group-hover:text-white transition-colors">
                            {notice.title}
                          </h4>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="hidden md:block text-[10px] font-bold opacity-50 uppercase">{notice.type}</span>
                          <div className="w-10 h-10 rounded-xl bg-gray-100 group-hover:bg-white/20 flex items-center justify-center text-gray-400 group-hover:text-white transition-all">
                            <Download size={18} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
                
                <div className="mt-8 pt-8 border-t border-gray-200/50 flex justify-center">
                  <button className="text-mits-maroon font-bold text-sm hover:underline">
                    View Archive Notices
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoticeBoard;
