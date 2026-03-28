import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, User, Tag, ArrowRight, Download, Share2 } from 'lucide-react';

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: {
    title: string;
    category?: string;
    date?: string;
    content: string;
    image?: string;
    type?: 'notice' | 'department' | 'resource' | 'about';
  } | null;
}

const DetailModal = ({ isOpen, onClose, data }: DetailModalProps) => {
  if (!data) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-3xl bg-white dark:bg-gray-900 rounded-[32px] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-10 p-2 bg-gray-100 dark:bg-white/10 hover:bg-mits-maroon hover:text-white text-gray-500 dark:text-gray-400 rounded-full transition-all"
            >
              <X size={20} />
            </button>

            {/* Header Image (Optional) */}
            {data.image && (
              <div className="h-48 sm:h-64 w-full relative shrink-0">
                <img 
                  src={data.image} 
                  alt={data.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-gray-900 to-transparent" />
              </div>
            )}

            {/* Content */}
            <div className="p-8 sm:p-10 overflow-y-auto custom-scrollbar">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                {data.category && (
                  <span className="px-3 py-1 bg-mits-maroon/10 text-mits-maroon dark:bg-mits-gold/10 dark:text-mits-gold text-[10px] font-black uppercase tracking-widest rounded-full">
                    {data.category}
                  </span>
                )}
                {data.date && (
                  <div className="flex items-center gap-1.5 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                    <Calendar size={12} />
                    {data.date}
                  </div>
                )}
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-6 leading-tight tracking-tight">
                {data.title}
              </h2>

              <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none text-gray-600 dark:text-gray-400 leading-relaxed space-y-4">
                {data.content.split('\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-10 pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-wrap gap-4">
                {data.type === 'resource' ? (
                  <button className="px-8 py-4 bg-mits-maroon text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-mits-maroon/90 transition-all shadow-xl shadow-mits-maroon/20">
                    <Download size={20} /> Download Resource
                  </button>
                ) : (
                  <button className="px-8 py-4 bg-mits-maroon text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-mits-maroon/90 transition-all shadow-xl shadow-mits-maroon/20">
                    Learn More <ArrowRight size={20} />
                  </button>
                )}
                <button className="px-8 py-4 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-gray-200 dark:hover:bg-white/10 transition-all">
                  <Share2 size={20} /> Share
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DetailModal;
