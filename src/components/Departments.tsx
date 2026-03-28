import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, GraduationCap, TrendingUp, Users, Target, Contact, Plane, ChevronRight, X } from 'lucide-react';

interface DepartmentsProps {
  onAdmissionClick?: () => void;
  onDetailClick?: (data: any) => void;
}

const Departments = ({ onAdmissionClick, onDetailClick }: DepartmentsProps) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cards = [
    { 
      title: 'Academics', 
      icon: <GraduationCap size={32} />, 
      type: 'gradient',
      bg: 'bg-gradient-to-br from-cyan-300/80 to-teal-400/80',
      action: () => onDetailClick?.({
        title: 'Academic Excellence at MITS',
        category: 'Academics',
        type: 'department',
        content: 'MITS Gwalior offers a wide range of undergraduate, postgraduate, and doctoral programs in various engineering and technology disciplines. Our curriculum is designed to meet industry standards and foster innovation. With state-of-the-art laboratories and a focus on research, we ensure our students are well-prepared for the challenges of the modern world.',
        image: 'https://web.mitsgwalior.in/images/slider/slider1.jpg'
      })
    },
    { 
      title: 'Quality initiatives', 
      icon: <TrendingUp size={32} />, 
      type: 'gradient',
      bg: 'bg-gradient-to-br from-cyan-300/80 to-teal-400/80',
      action: () => onDetailClick?.({
        title: 'Quality Initiatives & NAAC A++',
        category: 'Quality',
        type: 'department',
        content: 'The Internal Quality Assurance Cell (IQAC) at MITS is dedicated to maintaining and enhancing the quality of education and administrative processes. Our NAAC A++ accreditation is a testament to our commitment to excellence in teaching, research, and overall student development.',
        image: 'https://web.mitsgwalior.in/images/slider/slider2.jpg'
      })
    },
    { 
      title: 'Students Grievances & Counselling', 
      icon: <Users size={32} />, 
      type: 'gradient',
      bg: 'bg-gradient-to-br from-cyan-300/80 to-teal-400/80',
      action: () => onDetailClick?.({
        title: 'Student Support & Counselling',
        category: 'Support',
        type: 'department',
        content: 'We prioritize the well-being of our students. Our dedicated counselling cell and grievance redressal mechanism ensure that every student has a platform to voice their concerns and receive professional guidance for academic and personal growth.',
        image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop'
      })
    },
    { 
      title: 'Students Clubs', 
      links: ['Students Clubs', 'commemorative days'],
      icon: <Target size={32} />, 
      type: 'list',
      bg: 'bg-gradient-to-br from-mits-maroon to-blue-900',
      action: () => onDetailClick?.({
        title: 'Vibrant Student Clubs',
        category: 'Clubs',
        type: 'department',
        content: 'From technical societies like IEEE and SAE to cultural clubs for music, dance, and drama, MITS offers a vibrant campus life. These clubs provide students with opportunities to develop leadership skills, pursue hobbies, and build lasting friendships.',
        image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop'
      })
    },
    { 
      title: 'Admission', 
      icon: <Contact size={32} />, 
      type: 'gradient',
      bg: 'bg-gradient-to-br from-cyan-300/80 to-teal-400/80',
      action: () => onAdmissionClick?.()
    },
    { 
      title: 'Drone School', 
      icon: <Plane size={32} />, 
      type: 'gradient',
      bg: 'bg-gradient-to-br from-cyan-300/80 to-teal-400/80',
      action: () => onDetailClick?.({
        title: 'MITS Drone School',
        category: 'Innovation',
        type: 'department',
        content: 'MITS is proud to host one of the first Drone Schools in the region. We offer specialized training in drone piloting, maintenance, and data analysis, preparing students for the rapidly growing aerospace and logistics industries.',
        image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=2070&auto=format&fit=crop'
      })
    },
  ];

  return (
    <section id="departments" className="relative py-24 overflow-hidden">
      {/* Background Image with Blur */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://web.mitsgwalior.in/images/slider/slider1.jpg" 
          alt="Campus Background" 
          className="w-full h-full object-cover blur-sm scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          
          {/* Aerial View Card */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 lg:row-span-2 relative group rounded-sm overflow-hidden border-2 border-white/30 shadow-2xl min-h-[300px] md:min-h-full"
          >
            <img 
              src="https://web.mitsgwalior.in/images/slider/slider3.jpg" 
              alt="Aerial View" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-6">
              <h3 className="text-white text-3xl font-black uppercase tracking-tighter mb-2">AERIAL VIEW</h3>
              <p className="text-white/90 text-xl font-bold leading-tight mb-8">
                Madhav Institute of Technology & Science, Gwalior
              </p>
              
              <button 
                onClick={() => setIsVideoOpen(true)}
                className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/50 flex items-center justify-center text-white mb-8 hover:bg-mits-maroon transition-all group/play"
              >
                <Play fill="currentColor" size={24} className="ml-1" />
              </button>

              <button 
                onClick={() => setIsVideoOpen(true)}
                className="px-8 py-3 bg-mits-gold text-mits-maroon font-black uppercase text-sm tracking-widest hover:bg-white transition-all shadow-lg"
              >
                Take A Campus Tour
              </button>
            </div>
          </motion.div>

          {/* Grid Cards */}
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              onClick={card.action}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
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
              className={`${card.bg} relative p-8 rounded-xl shadow-xl border border-white/20 flex flex-col items-center justify-center text-center min-h-[240px] group cursor-pointer overflow-hidden`}
            >
              {/* Animated Background Pattern */}
              <motion.div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                style={{
                  backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                  backgroundSize: '24px 24px'
                }}
                animate={{
                  backgroundPosition: ['0px 0px', '24px 24px']
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />

              {/* Book/Page Texture Overlay */}
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute right-0 top-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
              </div>

              {card.type === 'list' ? (
                <div className="w-full text-left relative z-10">
                  <div className="space-y-4 mb-8">
                    {card.links?.map((link, lIdx) => (
                      <motion.div 
                        key={link} 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: (index * 0.1) + (lIdx * 0.1) }}
                        className="flex items-center gap-2 text-white hover:text-mits-gold transition-colors font-bold"
                      >
                        <ChevronRight size={18} className="text-mits-gold group-hover:translate-x-1 transition-transform" />
                        <span>{link}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ) : (
                <motion.h3 
                  className="text-2xl font-black text-white leading-tight mb-8 drop-shadow-md relative z-10"
                  whileHover={{ scale: 1.05 }}
                >
                  {card.title}
                </motion.h3>
              )}

              {/* Icon Circle at Bottom */}
              <motion.div 
                className="absolute bottom-4 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-mits-maroon border-4 border-white/30 flex items-center justify-center text-white shadow-lg z-10"
                whileHover={{ 
                  rotate: 360,
                  scale: 1.2,
                  backgroundColor: "#ffffff",
                  color: "#800000"
                }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
              >
                {card.icon}
              </motion.div>

              {/* Hover Reveal Overlay */}
              <motion.div 
                className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                initial={false}
              />
            </motion.div>
          ))}

        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
              >
                <X size={24} />
              </button>
              
              <iframe 
                className="w-full h-full"
                src="https://www.youtube.com/embed/UCKmCxK6awxsc4sV9PPETwHg?autoplay=1" 
                title="MITS Campus Tour"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Departments;
