import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Menu, X, GraduationCap, BookOpen, Users, Info, Microscope, Briefcase, Zap, Search, Moon, Sun, LogIn, Bell, User } from 'lucide-react';

const Navbar = ({ 
  toggleTheme, 
  isDark,
  onLoginClick,
  onAdmissionClick,
  onDetailClick
}: { 
  toggleTheme: () => void, 
  isDark: boolean,
  onLoginClick: () => void,
  onAdmissionClick: () => void,
  onDetailClick?: (data: any) => void
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [notifOpen, setNotifOpen] = useState(false);

  const searchableItems = [
    { title: 'Home', path: '#', type: 'section' },
    { title: 'About MITS', path: '#about', type: 'section' },
    { title: 'Academics', path: '#academics', type: 'section' },
    { title: 'Departments', path: '#departments', type: 'section' },
    { title: 'Announcements', path: '#notices', type: 'section' },
    { title: 'Resources', path: '#resources', type: 'section' },
    { title: 'Contact Us', path: '#contact', type: 'section' },
    { title: 'Computer Science & Engineering', path: '#departments', type: 'department' },
    { title: 'Information Technology', path: '#departments', type: 'department' },
    { title: 'Artificial Intelligence & Machine Learning', path: '#departments', type: 'department' },
    { title: 'Civil Engineering', path: '#departments', type: 'department' },
    { title: 'Mechanical Engineering', path: '#departments', type: 'department' },
    { title: 'Electrical Engineering', path: '#departments', type: 'department' },
    { title: 'Scheme of Examination', path: '#academics', type: 'resource' },
    { title: 'Syllabus', path: '#academics', type: 'resource' },
    { title: 'Academic Calendar', path: '#academics', type: 'resource' },
    { title: 'Previous Year Papers', path: '#resources', type: 'resource' },
    { title: 'Digital Notes', path: '#resources', type: 'resource' },
    { title: 'Exam Time Table', path: '#notices', type: 'notice' },
    { title: 'Placement Statistics', path: '#placement', type: 'placement' },
  ];

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }
    const query = searchQuery.toLowerCase();
    const filtered = searchableItems.filter(item => 
      item.title.toLowerCase().includes(query) || 
      item.type.toLowerCase().includes(query)
    );
    setSearchResults(filtered);
  }, [searchQuery]);

  const handleSearchItemClick = (item: any) => {
    setSearchOpen(false);
    setSearchQuery('');
    if (item.path.startsWith('#')) {
      const id = item.path.substring(1);
      const element = id ? document.getElementById(id) : document.body;
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Placement Drive', text: 'Amazon visiting on April 15th for SDE roles.', time: '2h ago', read: false },
    { id: 2, title: 'Exam Time Table', text: 'End Semester Exam Time Table for B.Tech IV Sem released.', time: '5h ago', read: false },
    { id: 3, title: 'AI/ML Workshop', text: 'Register for the upcoming 2-day workshop on AI/ML.', time: '1d ago', read: true },
    { id: 4, title: 'Holiday Notice', text: 'College will remain closed on April 2nd.', time: '2d ago', read: true },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '#' },
    { name: 'About', path: '#about' },
    { 
      name: 'Academics', 
      path: '#academics',
      mega: [
        { title: 'Curriculum', items: ['Courses', 'Scheme', 'Syllabus', 'Academic Calendar'] },
        { title: 'Examination', items: ['Time Table', 'Results', 'Degree Verification', 'Ordinances'] },
        { title: 'Resources', items: ['Library', 'E-Learning', 'NPTEL', 'Digital Repository'] }
      ]
    },
    { name: 'Departments', path: '#departments' },
    { 
      name: 'Placement', 
      path: '#placement',
      mega: [
        { title: 'Statistics', items: ['Placement 2023-24', 'Placement 2022-23', 'Top Recruiters', 'Placement Highlights'] },
        { title: 'Training', items: ['Soft Skills', 'Technical Training', 'Internships', 'Mock Interviews'] },
        { title: 'T&P Cell', items: ['Contact Us', 'Our Team', 'Infrastructure', 'Placement Policy'] }
      ]
    },
    { name: 'Resources', path: '#resources' },
    { name: 'Announcements', path: '#notices' },
    { name: 'Contact', path: '#contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (path.startsWith('#')) {
      e.preventDefault();
      const id = path.substring(1);
      const element = id ? document.getElementById(id) : document.body;
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-300">
      {/* Institutional Branding Header - Hidden on scroll */}
      <div className={`bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-white/5 transition-all duration-500 overflow-hidden ${scrolled ? 'h-0 opacity-0' : 'h-auto opacity-100'}`}>
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-10 h-10 md:w-20 md:h-20 bg-mits-maroon rounded-xl md:rounded-2xl flex items-center justify-center text-white font-black text-xl md:text-4xl shadow-xl shrink-0"
            >
              M
            </motion.div>
            <div className="text-center md:text-left">
              <h1 className="text-mits-maroon dark:text-mits-gold font-black text-[11px] md:text-2xl leading-tight tracking-tight">
                माधव प्रौद्योगिकी एवं विज्ञान संस्थान, ग्वालियर (म.प्र.), भारत
              </h1>
              <h2 className="text-gray-900 dark:text-white font-black text-[9px] md:text-lg leading-tight tracking-tight uppercase">
                Madhav Institute of Technology & Science, Gwalior (M.P.), INDIA
              </h2>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1 mt-1">
                <span className="text-mits-maroon dark:text-mits-gold font-bold text-[10px] md:text-xs uppercase tracking-wider">
                  Deemed University
                </span>
                <span className="text-gray-500 dark:text-gray-400 font-medium text-[9px] md:text-[11px] italic">
                  (Declared under Distinct Category by Ministry of Education, Government of India)
                </span>
              </div>
            </div>
          </div>

          {/* Accreditation Badge */}
          <div className="flex flex-col items-center md:items-end gap-2">
            <div className="bg-mits-maroon text-white px-4 py-2 rounded-xl shadow-lg shadow-mits-maroon/20 flex flex-col items-center">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">NAAC Accredited</span>
              <span className="text-xl font-black text-mits-gold">A++ GRADE</span>
            </div>
            <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
              <a href="#" className="hover:text-mits-maroon dark:hover:text-mits-gold transition-colors">Tenders</a>
              <a href="#" className="hover:text-mits-maroon dark:hover:text-mits-gold transition-colors">RTI</a>
              <a href="#" className="hover:text-mits-maroon dark:hover:text-mits-gold transition-colors">Alumni</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto px-4 mt-2">
        <div className={`glass rounded-2xl px-4 py-2 flex items-center justify-between shadow-lg transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-gray-900/90' : ''}`}>
          {/* Logo */}
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-6 h-6 md:w-10 md:h-10 bg-mits-maroon rounded-lg md:rounded-xl flex items-center justify-center text-white font-black text-sm md:text-xl shadow-lg shrink-0">
              M
            </div>
            <div>
              <h1 className="text-mits-maroon font-black text-[7px] sm:text-[10px] md:text-[12px] leading-tight dark:text-white uppercase">
                MITS Gwalior
              </h1>
              <h2 className="text-gray-500 font-bold text-[6px] sm:text-[9px] md:text-[11px] leading-tight dark:text-gray-300">
                Academic Portal
              </h2>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <div key={link.name} className="group relative">
                <a 
                  href={link.path || '#'}
                  onClick={(e) => scrollToSection(e, link.path || '#')}
                  className={`flex items-center gap-1 font-bold text-[12px] uppercase tracking-wide transition-all py-2 px-3 rounded-xl hover:bg-mits-maroon/5 dark:hover:bg-white/5 relative overflow-hidden ${scrolled ? 'text-gray-800 dark:text-white' : 'text-gray-700'}`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {link.mega && <ChevronDown size={12} className="group-hover:rotate-180 transition-transform relative z-10" />}
                  <motion.div 
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-mits-maroon dark:bg-mits-gold origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </a>
                
                {link.mega && (
                  <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    <div className="glass rounded-2xl p-6 shadow-2xl w-[500px] grid grid-cols-3 gap-6 text-gray-800 dark:text-white">
                      {link.mega.map((section) => (
                        <div key={section.title}>
                          <h3 className="text-mits-maroon font-bold text-[10px] uppercase tracking-widest mb-3 border-b border-mits-maroon/20 pb-1 dark:text-mits-gold">
                            {section.title}
                          </h3>
                          <ul className="space-y-1.5">
                            {section.items.map((item) => (
                              <li key={item}>
                                <button 
                                  onClick={(e) => {
                                    e.preventDefault();
                                  onDetailClick?.({
                                    title: item,
                                    category: section.title,
                                    type: 'notice',
                                    content: item.includes('Placement') || item.includes('Recruiters') 
                                      ? `MITS Gwalior has a stellar placement record. For the academic year ${item.includes('23-24') ? '2023-24' : '2022-23'}, we saw a significant increase in the number of recruiters and the average package offered.\n\nPlacement Highlights:\n- Highest Package: ₹1.2 Crore (International)\n- Average Package: ₹6.5 LPA\n- Total Offers: 1200+\n- Top Recruiters: Amazon, Google, Microsoft, Goldman Sachs, TCS, Infosys, Wipro, and many more.\n\nThe T&P Cell works tirelessly to bridge the gap between academia and industry.`
                                      : `Detailed information about ${item} at MITS Gwalior. This program is designed to enhance the employability of our students through rigorous training in ${item.toLowerCase()}.\n\nKey features include:\n- Expert-led workshops\n- Industry-aligned curriculum\n- Hands-on practice sessions\n- Personalized feedback and mentoring.`
                                  });
                                  }}
                                  className="text-gray-600 dark:text-gray-300 hover:text-mits-maroon dark:hover:text-mits-gold text-xs transition-colors block py-0.5 text-left w-full"
                                >
                                  {item}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search Toggle */}
            <button 
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-white transition-all"
            >
              <Search size={20} />
            </button>

            {/* Notification Toggle */}
            <div className="relative">
              <button 
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-white transition-all relative"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-mits-maroon text-white text-[10px] flex items-center justify-center rounded-full font-bold border-2 border-white dark:border-gray-900">
                    {unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full right-0 mt-2 w-80 glass rounded-2xl shadow-2xl overflow-hidden z-[100]"
                  >
                    <div className="p-4 border-b border-gray-100 dark:border-white/10 flex justify-between items-center">
                      <h3 className="font-bold text-sm text-gray-900 dark:text-white">Notifications</h3>
                      <button 
                        onClick={markAllRead}
                        className="text-[10px] font-bold text-mits-maroon dark:text-mits-gold uppercase tracking-widest hover:underline"
                      >
                        Mark all as read
                      </button>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map((notif) => (
                          <div 
                            key={notif.id}
                            className={`p-4 border-b border-gray-50 dark:border-white/5 last:border-0 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer ${!notif.read ? 'bg-mits-maroon/5 dark:bg-mits-gold/5' : ''}`}
                            onClick={() => {
                              setNotifications(notifications.map(n => n.id === notif.id ? { ...n, read: true } : n));
                            }}
                          >
                            <div className="flex justify-between items-start mb-1">
                              <h4 className={`text-xs font-bold ${!notif.read ? 'text-mits-maroon dark:text-mits-gold' : 'text-gray-900 dark:text-white'}`}>
                                {notif.title}
                              </h4>
                              <span className="text-[9px] text-gray-400">{notif.time}</span>
                            </div>
                            <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                              {notif.text}
                            </p>
                          </div>
                        ))
                      ) : (
                        <div className="p-8 text-center">
                          <p className="text-xs text-gray-500">No new notifications</p>
                        </div>
                      )}
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-white/5 text-center">
                      <button className="text-[10px] font-bold text-gray-500 uppercase tracking-widest hover:text-mits-maroon transition-colors">
                        View All Notifications
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-white transition-all"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <div className="hidden xl:flex items-center gap-2 ml-2">
              <button 
                onClick={onLoginClick}
                className="px-4 py-2 bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-white rounded-xl text-xs font-bold hover:bg-gray-200 transition-all flex items-center gap-2"
              >
                <LogIn size={14} /> Student Dashboard
              </button>
              <button 
                onClick={onAdmissionClick}
                className="px-4 py-2 bg-mits-maroon text-white rounded-xl text-xs font-bold hover:bg-mits-maroon/90 shadow-lg shadow-mits-maroon/20 transition-all"
              >
                Admissions
              </button>
            </div>

            <button className="lg:hidden p-2 text-mits-maroon dark:text-white" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 lg:absolute lg:top-full lg:left-0 w-full lg:px-4 pt-0 lg:pt-2 z-[100] lg:z-auto"
          >
            <div className="glass lg:rounded-2xl p-4 lg:p-4 shadow-2xl flex flex-col gap-4 h-full lg:h-auto bg-white dark:bg-gray-950 lg:bg-white/80 lg:dark:bg-gray-900/80">
              <div className="flex items-center gap-4 pt-10 lg:pt-0">
                <Search className="text-mits-maroon" size={24} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search resources, syllabus, notices..." 
                  className="flex-1 bg-transparent border-none focus:ring-0 text-lg font-medium text-gray-800 dark:text-white placeholder:text-gray-400"
                  autoFocus
                />
                <button onClick={() => { setSearchOpen(false); setSearchQuery(''); }} className="p-2 text-gray-400 hover:text-gray-600">
                  <X size={24} />
                </button>
              </div>

              {/* Search Results */}
              <div className="flex-1 overflow-y-auto border-t border-gray-100 dark:border-white/10 pt-4 space-y-2 no-scrollbar">
                {searchResults.length > 0 ? (
                  searchResults.map((result, i) => (
                    <button
                      key={i}
                      onClick={() => handleSearchItemClick(result)}
                      className="w-full flex items-center justify-between p-4 lg:p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-left"
                    >
                      <div>
                        <h4 className="text-base lg:text-sm font-bold text-gray-900 dark:text-white">{result.title}</h4>
                        <span className="text-[10px] uppercase tracking-widest text-mits-maroon dark:text-mits-gold font-bold">{result.type}</span>
                      </div>
                      <ChevronDown size={14} className="-rotate-90 text-gray-400" />
                    </button>
                  ))
                ) : searchQuery ? (
                  <div className="text-center py-12">
                    <p className="text-sm text-gray-500">No results found for "{searchQuery}"</p>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Type to search across MITS portal</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="lg:hidden fixed inset-0 z-[60] bg-white dark:bg-gray-950 p-6 overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-mits-maroon rounded-xl flex items-center justify-center text-white font-bold text-xl">M</div>
                <span className="font-black text-mits-maroon dark:text-white tracking-tighter text-xl">MITS GWALIOR</span>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => {
                    setIsOpen(false);
                    setSearchOpen(true);
                  }}
                  className="p-3 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white transition-all"
                >
                  <Search size={24} />
                </button>
                <button 
                  onClick={() => setNotifOpen(!notifOpen)}
                  className="p-3 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white transition-all relative"
                >
                  <Bell size={24} />
                  {unreadCount > 0 && (
                    <span className="absolute top-2 right-2 w-5 h-5 bg-mits-maroon text-white text-[10px] flex items-center justify-center rounded-full font-bold border-2 border-white dark:border-gray-950">
                      {unreadCount}
                    </span>
                  )}
                </button>
                <button 
                  onClick={toggleTheme}
                  className="p-3 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white transition-all"
                >
                  {isDark ? <Sun size={24} /> : <Moon size={24} />}
                </button>
                <button onClick={() => setIsOpen(false)} className="p-2 text-gray-500 dark:text-white"><X size={32} /></button>
              </div>
            </div>

            {/* Mobile Notifications Dropdown (Overlay) */}
            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-8 glass rounded-2xl overflow-hidden"
                >
                  <div className="p-4 border-b border-gray-100 dark:border-white/10 flex justify-between items-center">
                    <h3 className="font-bold text-sm text-gray-900 dark:text-white">Recent Notifications</h3>
                    <button onClick={markAllRead} className="text-[10px] font-bold text-mits-maroon dark:text-mits-gold uppercase">Mark Read</button>
                  </div>
                  <div className="max-h-60 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div key={notif.id} className="p-4 border-b border-gray-50 dark:border-white/5 last:border-0">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="text-xs font-bold text-gray-900 dark:text-white">{notif.title}</h4>
                          <span className="text-[9px] text-gray-400">{notif.time}</span>
                        </div>
                        <p className="text-[11px] text-gray-600 dark:text-gray-400">{notif.text}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <div className="space-y-8 pb-32">
              {navLinks.map((link) => (
                <div key={link.name} className="space-y-4">
                  <div className="flex justify-between items-center text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                    <a 
                      href={link.path || '#'} 
                      onClick={(e) => scrollToSection(e, link.path || '#')}
                    >
                      {link.name}
                    </a>
                    {link.mega && <ChevronDown size={24} className="text-mits-maroon" />}
                  </div>
                  {link.mega && (
                    <div className="pl-4 space-y-6 border-l-2 border-gray-100 dark:border-gray-800">
                      {link.mega.map((section) => (
                        <div key={section.title}>
                          <h4 className="text-[10px] font-black text-mits-maroon uppercase tracking-[0.2em] mb-3 dark:text-mits-gold">{section.title}</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {section.items.map((item) => (
                              <button 
                                key={item} 
                                onClick={(e) => {
                                  e.preventDefault();
                                  setIsOpen(false);
                                  onDetailClick?.({
                                    title: item,
                                    category: section.title,
                                    type: 'notice',
                                    content: item.includes('Placement') || item.includes('Recruiters') 
                                      ? `MITS Gwalior has a stellar placement record. For the academic year ${item.includes('23-24') ? '2023-24' : '2022-23'}, we saw a significant increase in the number of recruiters and the average package offered.\n\nPlacement Highlights:\n- Highest Package: ₹1.2 Crore (International)\n- Average Package: ₹6.5 LPA\n- Total Offers: 1200+\n- Top Recruiters: Amazon, Google, Microsoft, Goldman Sachs, TCS, Infosys, Wipro, and many more.\n- 90%+ Placement Record for eligible students.`
                                      : `Detailed information about ${item} at MITS Gwalior. This program is designed to enhance the employability of our students through rigorous training in ${item.toLowerCase()}.\n\nKey features include:\n- Expert-led workshops\n- Industry-aligned curriculum\n- Hands-on practice sessions\n- Personalized feedback and mentoring.`
                                  });
                                }}
                                className="px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-xl text-[11px] font-bold text-gray-600 dark:text-gray-300 hover:bg-mits-maroon/5 transition-colors text-left"
                              >
                                {item}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="absolute bottom-8 left-6 right-6 space-y-3">
              <button 
                onClick={() => {
                  setIsOpen(false);
                  onLoginClick();
                }}
                className="w-full py-4 bg-gray-100 dark:bg-white/5 text-gray-800 dark:text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200 dark:hover:bg-white/10 transition-all"
              >
                <User size={18} /> Student Dashboard
              </button>
              <button 
                onClick={() => {
                  setIsOpen(false);
                  onAdmissionClick();
                }}
                className="w-full py-4 bg-mits-maroon text-white rounded-2xl font-bold shadow-xl shadow-mits-maroon/20 flex items-center justify-center gap-2 hover:bg-mits-maroon/90 transition-all"
              >
                <GraduationCap size={18} /> Admissions 2026
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
