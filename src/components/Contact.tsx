import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const contactInfo = [
    { 
      label: 'Email Us', 
      value: 'director@mitsgwalior.in', 
      icon: <Mail className="text-mits-maroon" />, 
      desc: 'For general inquiries and official communication' 
    },
    { 
      label: 'Call Us', 
      value: '+91-751-2409300', 
      icon: <Phone className="text-mits-maroon" />, 
      desc: 'Available Mon-Sat, 10:00 AM to 5:00 PM' 
    },
    { 
      label: 'Visit Us', 
      value: 'Race Course Road, Gwalior, MP-474005', 
      icon: <MapPin className="text-mits-maroon" />, 
      desc: 'Located in the heart of Gwalior city' 
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-gray-800/50 transition-colors">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-mits-maroon font-black text-xs uppercase tracking-[0.3em] mb-4 block dark:text-mits-gold"
          >
            Get In Touch
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
          >
            We're Here to <span className="text-mits-maroon dark:text-mits-gold">Help You</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Have questions about admissions, academics, or campus life? Reach out to us.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 10 }}
                className="p-8 rounded-3xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:shadow-xl hover:shadow-mits-maroon/5 transition-all group"
              >
                <motion.div 
                  className="w-12 h-12 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-mits-maroon group-hover:text-white transition-all"
                  whileHover={{ rotate: 15 }}
                >
                  {info.icon}
                </motion.div>
                <h3 className="text-mits-maroon font-black text-[10px] uppercase tracking-widest mb-2 dark:text-mits-gold">{info.label}</h3>
                <p className="text-gray-900 dark:text-white font-bold text-lg mb-2">{info.value}</p>
                <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">{info.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass rounded-[30px] md:rounded-[40px] p-6 md:p-10 shadow-2xl border border-white/20 dark:border-white/10 relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
                >
                  <motion.div className="space-y-2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                    <label className="text-[10px] font-black text-mits-maroon uppercase tracking-widest dark:text-mits-gold">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 focus:ring-2 focus:ring-mits-maroon/20 focus:border-mits-maroon transition-all outline-none text-gray-800 dark:text-white"
                    />
                  </motion.div>
                  <motion.div className="space-y-2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                    <label className="text-[10px] font-black text-mits-maroon uppercase tracking-widest dark:text-mits-gold">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 focus:ring-2 focus:ring-mits-maroon/20 focus:border-mits-maroon transition-all outline-none text-gray-800 dark:text-white"
                    />
                  </motion.div>
                  <motion.div className="space-y-2 md:col-span-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <label className="text-[10px] font-black text-mits-maroon uppercase tracking-widest dark:text-mits-gold">Subject</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Inquiry about B.Tech CSE" 
                      className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 focus:ring-2 focus:ring-mits-maroon/20 focus:border-mits-maroon transition-all outline-none text-gray-800 dark:text-white"
                    />
                  </motion.div>
                  <motion.div className="space-y-2 md:col-span-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    <label className="text-[10px] font-black text-mits-maroon uppercase tracking-widest dark:text-mits-gold">Message</label>
                    <textarea 
                      required
                      rows={4} 
                      placeholder="How can we help you?" 
                      className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 focus:ring-2 focus:ring-mits-maroon/20 focus:border-mits-maroon transition-all outline-none text-gray-800 dark:text-white resize-none"
                    />
                  </motion.div>
                  <motion.div className="md:col-span-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={isSubmitting}
                      className="w-full md:w-auto px-12 py-5 bg-mits-maroon text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-mits-maroon/90 shadow-xl shadow-mits-maroon/20 transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'} <Send size={20} className={isSubmitting ? 'animate-pulse' : ''} />
                    </motion.button>
                  </motion.div>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                    className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8"
                  >
                    <CheckCircle2 size={48} />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Message Sent!</h3>
                  <p className="text-gray-600 dark:text-gray-400 max-w-sm">
                    Thank you for reaching out. Our team will get back to you shortly.
                  </p>
                  <motion.button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 text-mits-maroon dark:text-mits-gold font-bold flex items-center gap-2 hover:gap-4 transition-all"
                  >
                    Send another message <ArrowRight size={20} />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Map Embed Placeholder */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 h-[300px] md:h-[400px] rounded-[30px] md:rounded-[40px] overflow-hidden shadow-2xl border border-white/20 dark:border-white/10 relative"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.16709849363!2d78.2049633753384!3d26.2302253770597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c14c64938e5f%3A0x87b3d6a725f7b077!2sMadhav%20Institute%20of%20Technology%20%26%20Science%2C%20Gwalior!5e0!3m2!1sen!2sin!4v1711612345678!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute top-8 right-8 glass p-6 rounded-3xl shadow-2xl hidden md:block">
            <h4 className="text-mits-maroon font-black text-xs uppercase tracking-widest mb-2 dark:text-mits-gold">Campus Location</h4>
            <p className="text-gray-800 dark:text-white font-bold text-sm">MITS Gwalior, MP, India</p>
            <a 
              href="https://www.google.com/maps/place/Madhav+Institute+of+Technology+%26+Science,+Gwalior/@26.2302254,78.207152,17z/data=!3m1!4b1!4m6!3m5!1s0x3976c14c64938e5f:0x87b3d6a725f7b077!8m2!3d26.2302254!4d78.207152!16s%2Fm%2F02qxs_p?entry=ttu&g_ep=EgoyMDI2MDMyNC4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-2 text-mits-maroon font-bold text-[10px] uppercase tracking-widest hover:gap-4 transition-all dark:text-mits-gold"
            >
              Get Directions <ArrowRight size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
