import React from 'react';
import { motion } from 'motion/react';
import { FileText, BookOpen, ClipboardList, FileCheck, ArrowRight, Download, ExternalLink } from 'lucide-react';

interface ResourcesProps {
  onDetailClick?: (data: any) => void;
}

const Resources = ({ onDetailClick }: ResourcesProps) => {
  const resources = [
    { 
      title: 'Previous Year Papers', 
      icon: <FileText className="text-mits-maroon" />, 
      desc: 'Access a comprehensive archive of past examination papers for all branches.',
      link: '#',
      count: '500+ Papers'
    },
    { 
      title: 'Digital Notes & E-Books', 
      icon: <BookOpen className="text-mits-maroon" />, 
      desc: 'Download high-quality study materials and reference books curated by faculty.',
      link: '#',
      count: '1200+ Resources'
    },
    { 
      title: 'Examination Results', 
      icon: <ClipboardList className="text-mits-maroon" />, 
      desc: 'Check your semester results, re-evaluation status, and degree verification.',
      link: '#',
      count: 'Instant Access'
    },
    { 
      title: 'Forms & Applications', 
      icon: <FileCheck className="text-mits-maroon" />, 
      desc: 'Download scholarship forms, leave applications, and other official documents.',
      link: '#',
      count: '45+ Forms'
    },
  ];

  return (
    <section id="resources" className="py-24 bg-white dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-mits-maroon font-black text-xs uppercase tracking-[0.3em] mb-4 block dark:text-mits-gold"
            >
              Student Support
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight"
            >
              Essential <span className="text-mits-maroon dark:text-mits-gold">Academic Tools</span>
            </motion.h2>
          </div>
          <motion.button 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:flex items-center gap-2 text-mits-maroon font-bold hover:gap-4 transition-all dark:text-mits-gold"
          >
            Explore All Resources <ArrowRight size={20} />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group p-10 rounded-[40px] bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:shadow-2xl hover:shadow-mits-maroon/10 transition-all flex flex-col sm:flex-row gap-8 items-center sm:items-start text-center sm:text-left cursor-pointer relative overflow-hidden"
            >
              {/* Ripple Background Effect */}
              <motion.div 
                className="absolute -right-10 -bottom-10 w-40 h-40 bg-mits-maroon/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              <motion.div 
                className="w-20 h-20 bg-white dark:bg-gray-800 rounded-3xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform shrink-0 relative z-10"
                whileHover={{ scale: 1.1, rotate: 12 }}
              >
                {resource.icon}
              </motion.div>
              <div className="flex-1 relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-mits-maroon dark:group-hover:text-mits-gold transition-colors">
                    {resource.title}
                  </h3>
                  <motion.span 
                    whileHover={{ scale: 1.1 }}
                    className="px-3 py-1 bg-mits-maroon/10 text-mits-maroon dark:bg-mits-gold/10 dark:text-mits-gold text-[10px] font-black uppercase rounded-full tracking-widest"
                  >
                    {resource.count}
                  </motion.span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed mb-8">
                  {resource.desc}
                </p>
                <div className="flex items-center gap-6">
                  <motion.button 
                    whileHover={{ x: 5 }}
                    onClick={() => onDetailClick?.({
                      title: resource.title,
                      category: 'Student Resource',
                      type: 'resource',
                      content: `${resource.desc}\n\nThis resource is part of the MITS digital library and is provided to assist students in their academic journey. You can access the full content online or download it for offline use.\n\nFile Information:\n- Format: PDF/XLS\n- Availability: ${resource.count}\n- Last Updated: 2026`
                    })}
                    className="flex items-center gap-2 text-mits-maroon font-bold text-sm uppercase tracking-widest dark:text-mits-gold group-hover:gap-4 transition-all"
                  >
                    Access Now <ArrowRight size={16} />
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 text-gray-400 hover:text-mits-maroon dark:hover:text-mits-gold transition-colors text-sm font-bold uppercase tracking-widest"
                  >
                    <Download size={16} /> Download
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resources;
