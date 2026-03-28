import React from 'react';
import { motion } from 'motion/react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, ArrowUp, ExternalLink, ShieldCheck, Globe, Zap } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    {
      title: 'Quick Links',
      links: ['Home', 'About MITS', 'Academics', 'Departments', 'Admissions', 'Contact Us']
    },
    {
      title: 'Student Portal',
      links: ['Results', 'Time Table', 'Syllabus', 'Academic Calendar', 'Scholarships', 'Library']
    },
    {
      title: 'Important Links',
      links: ['UGC', 'AICTE', 'RGPV Bhopal', 'DTE MP', 'NIRF', 'NAAC']
    }
  ];

  return (
    <footer className="bg-white dark:bg-gray-950 pt-24 pb-12 transition-colors border-t border-gray-100 dark:border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-mits-maroon rounded-3xl flex items-center justify-center text-white font-black text-3xl shadow-2xl shadow-mits-maroon/20">
                M
              </div>
              <div>
                <h2 className="text-mits-maroon dark:text-white font-black text-lg md:text-2xl leading-tight">MITS GWALIOR</h2>
                <p className="text-[9px] md:text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Excellence Since 1957</p>
              </div>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed mb-10 max-w-md">
              Madhav Institute of Technology & Science, Gwalior is a premier technical institution committed to providing world-class education and fostering innovation for the betterment of society.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Facebook, url: 'https://www.facebook.com/MitsMadhavIstituteOfTechnologyScienceGwalior/', color: '#1877F2' },
                { Icon: Twitter, url: 'https://x.com/MITS_Gwalior', color: '#1DA1F2' },
                { Icon: Instagram, url: 'https://www.instagram.com/mits_gwalior/?hl=en', color: '#E4405F' },
                { Icon: Linkedin, url: 'https://www.linkedin.com/school/mitsdugwalior/', color: '#0A66C2' },
                { Icon: Youtube, url: 'https://www.youtube.com/channel/UCKmCxK6awxsc4sV9PPETwHg/videos', color: '#FF0000' }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ 
                    y: -8, 
                    scale: 1.2,
                    backgroundColor: social.color,
                    color: '#ffffff',
                    boxShadow: `0 10px 25px -5px ${social.color}40`
                  }}
                  className="w-12 h-12 bg-gray-50 dark:bg-white/5 rounded-2xl flex items-center justify-center text-gray-400 transition-all duration-300"
                >
                  <social.Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((section, sIdx) => (
            <motion.div 
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + (sIdx * 0.1) }}
            >
              <h3 className="text-mits-maroon dark:text-mits-gold font-black text-xs uppercase tracking-[0.2em] mb-8 border-b border-mits-maroon/10 pb-2">
                {section.title}
              </h3>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link}>
                    <motion.a 
                      href="#" 
                      whileHover={{ x: 5 }}
                      className="text-gray-500 dark:text-gray-400 hover:text-mits-maroon dark:hover:text-mits-gold text-sm font-bold transition-all flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 bg-gray-200 dark:bg-white/10 rounded-full group-hover:bg-mits-maroon dark:group-hover:bg-mits-gold transition-all" />
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-gray-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center md:justify-start gap-8 text-[10px] font-black text-gray-400 uppercase tracking-widest"
          >
            <span>© 2026 MITS Gwalior</span>
            <a href="#" className="hover:text-mits-maroon dark:hover:text-mits-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-mits-maroon dark:hover:text-mits-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-mits-maroon dark:hover:text-mits-gold transition-colors">Sitemap</a>
          </motion.div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
              <ShieldCheck size={16} className="text-green-500" />
              <span>Secure Portal</span>
            </div>
            <motion.button 
              onClick={scrollToTop}
              whileHover={{ 
                y: -5,
                backgroundColor: '#800000',
                boxShadow: '0 20px 25px -5px rgba(128, 0, 0, 0.3)'
              }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-mits-maroon text-white rounded-2xl flex items-center justify-center shadow-2xl shadow-mits-maroon/20 transition-all"
            >
              <ArrowUp size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
