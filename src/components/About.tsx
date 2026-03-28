import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'motion/react';
import { Award, Users, Building2, TrendingUp, ArrowRight } from 'lucide-react';

interface AboutProps {
  onDetailClick?: (data: any) => void;
}

const Counter = ({ value, suffix = "" }: { value: string, suffix?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);
  
  // Extract numeric part
  const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
  
  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = numericValue;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setDisplayValue(end);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, numericValue]);

  return (
    <span ref={ref}>
      {displayValue}{suffix || (value.includes('%') ? '%' : value.includes('+') ? '+' : '')}
    </span>
  );
};

const About = ({ onDetailClick }: AboutProps) => {
  const stats = [
    { 
      label: 'Placement Record', 
      value: '95%+', 
      icon: <TrendingUp className="text-mits-maroon" />, 
      desc: 'Top-tier companies visiting campus yearly' 
    },
    { 
      label: 'NIRF Ranking', 
      value: 'Top 200', 
      icon: <Award className="text-mits-maroon" />, 
      desc: 'Consistently ranked among best engineering colleges' 
    },
    { 
      label: 'Faculty Strength', 
      value: '250+', 
      icon: <Users className="text-mits-maroon" />, 
      desc: 'Highly qualified PhD holders and industry experts' 
    },
    { 
      label: 'Campus Area', 
      value: '45 Acres', 
      icon: <Building2 className="text-mits-maroon" />, 
      desc: 'State-of-the-art infrastructure and green campus' 
    },
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-gray-900 transition-colors overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:w-1/2"
          >
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-mits-maroon font-black text-xs uppercase tracking-[0.3em] mb-4 block dark:text-mits-gold"
            >
              About the Institute
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-8 leading-tight"
            >
              A Legacy of Excellence in <br />
              <span className="text-mits-maroon dark:text-mits-gold">Technical Education</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed"
            >
              Madhav Institute of Technology & Science (MITS), Gwalior was established in 1957 by His Highness Late Sir Jiwaji Rao Scindia, Maharaja of Gwalior. The foundation stone of the Institute was laid by Late Dr. Rajendra Prasad, the then President of India.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-gray-600 dark:text-gray-400 text-lg mb-10 leading-relaxed"
            >
              The institute has a rich heritage of producing world-class engineers who are leading global organizations. With NAAC A++ accreditation, we continue to innovate and provide student-centric technical education.
            </motion.p>
            
            <motion.button 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              onClick={() => onDetailClick?.({
                title: 'Our Rich History & Legacy',
                category: 'Heritage',
                type: 'about',
                image: 'https://web.mitsgwalior.in/images/slider/slider1.jpg',
                content: `Madhav Institute of Technology & Science (MITS), Gwalior was established in 1957 by His Highness Late Sir Jiwaji Rao Scindia, Maharaja of Gwalior. The foundation stone of the Institute was laid by Late Dr. Rajendra Prasad, the then President of India on 20th October, 1956. The building was inaugurated by Late Dr. S. Radhakrishnan, the then Vice President of India on 11th December, 1964.\n\nThe institute has a rich heritage of producing world-class engineers who are leading global organizations. With NAAC A++ accreditation, we continue to innovate and provide student-centric technical education. Over the decades, MITS has evolved into a premier center for technical education, research, and innovation, consistently ranking among the top engineering colleges in India.`
              })}
              className="flex items-center gap-2 text-mits-maroon font-bold hover:gap-4 transition-all dark:text-mits-gold group"
            >
              Learn More About Our History <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>

          {/* Right Stats Grid */}
          <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100,
                  damping: 15
                }}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.2 }
                }}
                className="p-8 rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:shadow-2xl hover:shadow-mits-maroon/10 transition-all group relative overflow-hidden"
              >
                {/* Decorative Background Element */}
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-mits-maroon/5 rounded-full group-hover:scale-150 transition-transform duration-700" />
                
                <div className="w-14 h-14 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform relative z-10">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-2 relative z-10">
                  <Counter value={stat.value} />
                  {stat.value.includes('Acres') && <span className="text-xl ml-1">Acres</span>}
                </h3>
                <p className="text-mits-maroon font-bold text-sm mb-3 dark:text-mits-gold relative z-10">{stat.label}</p>
                <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed relative z-10">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
