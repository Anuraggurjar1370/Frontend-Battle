import React from 'react';
import { motion } from 'motion/react';
import { Newspaper, Bell, TrendingUp, Award, ExternalLink } from 'lucide-react';

const BentoGrid = () => {
  const highlights = [
    {
      title: "Latest Circulars",
      icon: <Bell className="text-mits-maroon" />,
      content: [
        "End Sem Exam Schedule - June 2026",
        "Registration for Summer Internship Program",
        "Hostel Allotment List - Phase II",
        "Scholarship Application Deadline Extended"
      ],
      size: "col-span-1 md:col-span-2 row-span-2",
      color: "bg-white"
    },
    {
      title: "Campus News",
      icon: <Newspaper className="text-blue-600" />,
      image: "https://mitsgwalior.in/index.php",
      description: "MITS Gwalior secures top rank in NIRF Innovation Ranking 2025.",
      size: "col-span-1 md:col-span-2 row-span-1",
      color: "bg-blue-50"
    },
    {
      title: "Placement Peak",
      icon: <TrendingUp className="text-green-600" />,
      stats: "45 LPA",
      label: "Highest Package",
      size: "col-span-1 row-span-1",
      color: "bg-green-50"
    },
    {
      title: "Research Excellence",
      icon: <Award className="text-purple-600" />,
      description: "Faculty published 50+ papers in Q1 Journals this quarter.",
      size: "col-span-1 row-span-1",
      color: "bg-purple-50"
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-mits-maroon font-bold text-sm uppercase tracking-widest mb-2">Updates & Highlights</h2>
            <h3 className="text-4xl font-bold text-gray-900">Campus <span className="text-mits-maroon">Pulse</span></h3>
          </div>
          <button className="text-mits-maroon font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All Updates <ExternalLink size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[600px]">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`${item.size} ${item.color} rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col justify-between group hover:shadow-xl transition-all duration-500 overflow-hidden relative`}
            >
              {item.image && (
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              )}
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-white rounded-2xl shadow-sm">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Priority High</span>
                </div>
                
                <h4 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h4>
                
                {item.content && (
                  <ul className="space-y-4">
                    {item.content.map((text, i) => (
                      <li key={i} className="flex items-start gap-3 group/item cursor-pointer">
                        <div className="w-1.5 h-1.5 rounded-full bg-mits-maroon mt-2 group-hover/item:scale-150 transition-transform" />
                        <span className="text-gray-600 text-sm font-medium group-hover/item:text-mits-maroon transition-colors">{text}</span>
                      </li>
                    ))}
                  </ul>
                )}
                
                {item.description && (
                  <p className="text-gray-600 leading-relaxed font-medium">
                    {item.description}
                  </p>
                )}
              </div>

              {item.stats && (
                <div className="relative z-10 mt-4">
                  <div className="text-4xl font-black text-mits-maroon">{item.stats}</div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">{item.label}</div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
