import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Calendar, ClipboardList, ArrowRight, Facebook, Twitter, Instagram, Linkedin, Youtube, Download, Bell, ChevronLeft, ChevronRight } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [text, setText] = useState('');
  const fullText = "Everything You Need as a Student — In One Place";
  const [index, setIndex] = useState(0);

  const slides = [
    "input_file_0.png",
    "input_file_1.png",
    "input_file_2.png"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + fullText[index]);
        setIndex((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  const socialIcons = [
    { name: 'Facebook', icon: <Facebook size={18} />, color: 'bg-[#3b5998]', url: 'https://www.facebook.com/MitsMadhavIstituteOfTechnologyScienceGwalior/' },
    { name: 'Twitter', icon: <Twitter size={18} />, color: 'bg-[#1da1f2]', url: 'https://x.com/MITS_Gwalior' },
    { name: 'Instagram', icon: <Instagram size={18} />, color: 'bg-[#e1306c]', url: 'https://www.instagram.com/mits_gwalior/?hl=en' },
    { name: 'Linkedin', icon: <Linkedin size={18} />, color: 'bg-[#0077b5]', url: 'https://www.linkedin.com/school/mitsdugwalior/' },
    { name: 'Youtube', icon: <Youtube size={18} />, color: 'bg-[#ff0000]', url: 'https://www.youtube.com/channel/UCKmCxK6awxsc4sV9PPETwHg/videos' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden pt-32 md:pt-40">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img 
              src={slides[currentSlide]} 
              alt={`MITS Slide ${currentSlide}`} 
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = `https://picsum.photos/seed/mits-slide-${currentSlide}/1920/1080`;
              }}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-mits-maroon/80 via-mits-maroon/40 to-transparent z-10" />
      </div>

      {/* Slider Navigation Arrows */}
      <div className="absolute inset-0 z-30 flex items-center justify-between px-4 pointer-events-none">
        <button 
          onClick={prevSlide}
          className="p-3 rounded-full bg-black/20 hover:bg-mits-maroon text-white backdrop-blur-md transition-all pointer-events-auto group"
        >
          <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
        </button>
        <button 
          onClick={nextSlide}
          className="p-3 rounded-full bg-black/20 hover:bg-mits-maroon text-white backdrop-blur-md transition-all pointer-events-auto group"
        >
          <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Slider Dots */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-1.5 transition-all rounded-full ${currentSlide === i ? 'w-8 bg-mits-gold' : 'w-4 bg-white/50 hover:bg-white'}`}
          />
        ))}
      </div>

      {/* Social Media Sidebar - Hidden on Mobile */}
      <div className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-1">
        {socialIcons.map((social) => (
          <motion.a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: -10 }}
            className={`${social.color} text-white p-3 rounded-l-lg shadow-lg flex items-center justify-center transition-all`}
          >
            {social.icon}
          </motion.a>
        ))}
      </div>

      <div className="container mx-auto px-4 z-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-mits-gold/30 text-white font-bold text-[9px] md:text-[10px] uppercase tracking-[0.2em] mb-4 md:mb-6 border border-white/30 backdrop-blur-sm">
              Student-Centric Academic Portal
            </span>
            <h1 className="text-2xl sm:text-4xl md:text-7xl font-bold text-white leading-tight mb-4 md:mb-6 min-h-[1.2em] tracking-tight">
              {text}<span className="animate-pulse">|</span>
            </h1>
            <p className="text-sm sm:text-lg md:text-xl text-white/90 max-w-2xl mb-8 md:mb-10 leading-relaxed font-medium">
              Access your schemes, syllabus, and latest academic updates instantly. Designed to empower your educational journey at MITS.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(128, 0, 0, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('academics')}
                className="w-full sm:w-auto px-6 md:px-8 py-3.5 md:py-4 bg-mits-maroon text-white rounded-xl md:rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-mits-maroon/90 transition-all shadow-xl border border-white/10 text-sm md:text-base"
              >
                <ClipboardList size={18} className="md:w-5 md:h-5" /> View Scheme
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('notices')}
                className="w-full sm:w-auto px-6 md:px-8 py-3.5 md:py-4 glass text-mits-maroon rounded-xl md:rounded-2xl font-bold transition-all flex items-center justify-center gap-2 text-sm md:text-base"
              >
                <Bell size={18} className="md:w-5 md:h-5" /> Latest Updates
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-64 h-64 bg-mits-gold/10 rounded-full blur-3xl"
            animate={{
              x: [Math.random() * 100, Math.random() * 500, Math.random() * 100],
              y: [Math.random() * 100, Math.random() * 500, Math.random() * 100],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Notification Ticker */}
      <div className="absolute bottom-0 w-full bg-mits-maroon/90 backdrop-blur-md py-3 z-30 border-t border-white/10">
        <div className="container mx-auto px-4 flex items-center gap-4">
          <div className="bg-white text-mits-maroon px-4 py-1 rounded-full text-[10px] font-black uppercase whitespace-nowrap shadow-md">
            Live Updates
          </div>
          <div className="overflow-hidden flex-1">
            <motion.div 
              animate={{ x: [1000, -2000] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="text-white text-xs font-bold whitespace-nowrap flex gap-12"
            >
              <span>• End Semester Examination Schedule - June 2026 is now available</span>
              <span>• Registration for Summer Internship Program 2026 starts from April 1st</span>
              <span>• New Elective Courses introduced for VII Semester Students</span>
              <span>• MITS Gwalior secures A++ Grade in NAAC Accreditation</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
