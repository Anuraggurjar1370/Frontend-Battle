import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ArrowRightCircle } from 'lucide-react';

interface AnnouncementsProps {
  onDetailClick?: (data: any) => void;
}

const Announcements = ({ onDetailClick }: AnnouncementsProps) => {
  const [activeTab, setActiveTab] = useState('Examination');

  const categories = [
    'All', 'Academic', 'Examination', 'Admission', 'Events', 'Tender', 'Recruitment', 'Scholarship'
  ];

  const notices = [
    { 
      title: 'End Semester Examination Time Table Jan. - June 2026 (RGPV Affiliated)', 
      category: 'Examination',
      url: '#'
    },
    { 
      title: 'CGPA Improvement Exam Form Submission Notice April May - 2026 Examination (RGPV Affiliated)', 
      category: 'Examination',
      url: '#'
    },
    { 
      title: 'Notice For Exam Form Submission - April - May 2026 Examination (Only for Students Enrolled Under RGPV)', 
      category: 'Examination',
      url: '#'
    },
    { 
      title: 'Challenge Notice December - 2025 Examination (RGPV Affiliated)', 
      category: 'Examination',
      url: '#'
    },
    { 
      title: 'Revaluation Result Dec. 2025 Examination (RGPV Affiliated)', 
      category: 'Examination',
      url: '#'
    },
    { 
      title: 'Result Notification B.Arch/MBA/MCA I semester July-Dec. 2025', 
      category: 'Examination',
      url: '#'
    },
    { 
      title: 'New Academic Calendar for Session 2026-27', 
      category: 'Academic',
      url: '#'
    },
    { 
      title: 'B.Tech Admission Open for Academic Year 2026', 
      category: 'Admission',
      url: '#'
    },
    { 
      title: 'Annual Cultural Fest "MITS-UTSAV" 2026 Dates Announced', 
      category: 'Events',
      url: '#'
    },
  ];

  const filteredNotices = activeTab === 'All' 
    ? notices 
    : notices.filter(notice => notice.category === activeTab);

  return (
    <section id="notices" className="py-12 md:py-20 bg-white dark:bg-gray-950 transition-colors">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="mb-8 md:mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2 relative inline-block">
            Highlights
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-mits-maroon rounded-full" />
          </h2>
        </div>

        {/* Tabs Bar */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-t-lg border-b border-gray-200 dark:border-gray-800 overflow-x-auto no-scrollbar">
          <div className="flex min-w-max">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`relative px-8 py-4 text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === category 
                  ? 'bg-mits-maroon text-white' 
                  : 'text-gray-600 dark:text-gray-400 hover:text-mits-maroon dark:hover:text-mits-gold'
                }`}
              >
                {category}
                {activeTab === category && (
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-mits-maroon z-10" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border border-t-0 border-gray-200 dark:border-gray-800 shadow-sm rounded-b-lg overflow-hidden">
          {/* Notices List */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-900 p-6 min-h-[400px]">
            <div className="space-y-1">
              <AnimatePresence mode="wait">
                {filteredNotices.length > 0 ? (
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="divide-y divide-gray-100 dark:divide-gray-800"
                  >
                    {filteredNotices.map((notice, index) => (
                      <motion.a 
                        key={index}
                        href={notice.url}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ x: 10 }}
                        onClick={(e) => {
                          e.preventDefault();
                          onDetailClick?.({
                            title: notice.title,
                            category: notice.category,
                            date: '28 Mar 2026',
                            type: 'notice',
                            content: `This is the official notification regarding ${notice.title}. All students are advised to read the details carefully and follow the instructions provided. For further queries, please contact the respective department or the administrative office.\n\nKey points to remember:\n1. Ensure all documents are submitted on time.\n2. Check the official website regularly for updates.\n3. Follow the prescribed format for applications.\n\nIssued by: Registrar, MITS Gwalior.`
                          });
                        }}
                        className="flex items-start gap-4 py-4 px-2 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group relative overflow-hidden"
                      >
                        {/* Pulsing Glow for important/new items (first 2) */}
                        {index < 2 && (
                          <motion.div 
                            className="absolute left-0 top-0 w-1 h-full bg-mits-maroon dark:bg-mits-gold"
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        )}
                        
                        <motion.div
                          whileHover={{ rotate: 90 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <ArrowRightCircle className="text-mits-maroon mt-1 flex-shrink-0 group-hover:text-mits-maroon dark:group-hover:text-mits-gold transition-colors" size={20} />
                        </motion.div>
                        
                        <span className="text-gray-700 dark:text-gray-300 font-medium leading-relaxed group-hover:text-mits-maroon dark:group-hover:text-mits-gold transition-colors">
                          {notice.title}
                          {index < 2 && (
                            <motion.span 
                              initial={{ opacity: 0, scale: 0.5 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="ml-2 inline-block px-2 py-0.5 bg-mits-maroon text-white text-[8px] font-black uppercase rounded-full tracking-tighter"
                            >
                              New
                            </motion.span>
                          )}
                        </span>
                      </motion.a>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full py-20 text-gray-400"
                  >
                    <p className="text-lg font-medium italic">No updates available in this category.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Image Section */}
          <div className="lg:col-span-1 bg-gray-100 dark:bg-gray-800 relative min-h-[300px] lg:min-h-full">
            <img 
              src="https://web.mitsgwalior.in/images/slider/slider2.jpg" 
              alt="MITS Highlights" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = "https://picsum.photos/seed/mits-highlights/800/600";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <p className="text-white font-bold text-sm">Empowering Students through Excellence in Education</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Announcements;
