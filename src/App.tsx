import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Academics from './components/Academics';
import Departments from './components/Departments';
import Announcements from './components/Announcements';
import Resources from './components/Resources';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import AdmissionModal from './components/AdmissionModal';
import DetailModal from './components/DetailModal';
import ChatBot from './components/ChatBot';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Toaster } from 'sonner';

function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [loading, setLoading] = useState(true);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAdmissionOpen, setIsAdmissionOpen] = useState(false);
  const [detailData, setDetailData] = useState<{
    title: string;
    category?: string;
    date?: string;
    content: string;
    image?: string;
    type?: 'notice' | 'department' | 'resource' | 'about';
  } | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  
  const handleDetailOpen = (data: any) => {
    setDetailData(data);
    setIsDetailOpen(true);
  };
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-700 font-sans selection:bg-mits-maroon/20 selection:text-mits-maroon">
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
            className="fixed inset-0 z-[200] bg-white dark:bg-gray-950 flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-24 h-24 bg-mits-maroon rounded-3xl flex items-center justify-center text-white font-black text-4xl shadow-2xl mb-8"
            >
              M
            </motion.div>
            <div className="w-48 h-1 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden relative">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-mits-maroon dark:bg-mits-gold"
              />
            </div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-4 text-mits-maroon dark:text-mits-gold font-bold text-[10px] uppercase tracking-[0.3em]"
            >
              Madhav Institute of Technology & Science
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-mits-maroon dark:bg-mits-gold z-[100] origin-left"
        style={{ scaleX }}
      />

      <Navbar 
        toggleTheme={toggleTheme} 
        isDark={isDark} 
        onLoginClick={() => setIsLoginOpen(true)}
        onAdmissionClick={() => setIsAdmissionOpen(true)}
        onDetailClick={handleDetailOpen}
      />
      
      <main>
        <Hero />
        <About onDetailClick={handleDetailOpen} />
        <Academics />
        <Departments 
          onAdmissionClick={() => setIsAdmissionOpen(true)} 
          onDetailClick={handleDetailOpen}
        />
        <Announcements onDetailClick={handleDetailOpen} />
        <Resources onDetailClick={handleDetailOpen} />
        <Contact />
      </main>
      
      <Footer />

      {/* Modals */}
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      <AdmissionModal isOpen={isAdmissionOpen} onClose={() => setIsAdmissionOpen(false)} />
      <DetailModal 
        isOpen={isDetailOpen} 
        onClose={() => setIsDetailOpen(false)} 
        data={detailData} 
      />
      
      <ChatBot />
      
      {/* Toast Notifications */}
      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default App;
