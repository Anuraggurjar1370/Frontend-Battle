import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Code, Zap, Building2, Microscope, Compass, ArrowRight } from 'lucide-react';

const DepartmentCards = () => {
  const depts = [
    {
      name: "Computer Science",
      icon: <Code className="text-blue-500" />,
      stats: "98%",
      package: "12.5 LPA",
      color: "from-blue-500/10 to-blue-500/5",
      accent: "bg-blue-500"
    },
    {
      name: "Information Technology",
      icon: <Cpu className="text-indigo-500" />,
      stats: "95%",
      package: "10.2 LPA",
      color: "from-indigo-500/10 to-indigo-500/5",
      accent: "bg-indigo-500"
    },
    {
      name: "Electronics & Comm.",
      icon: <Zap className="text-orange-500" />,
      stats: "92%",
      package: "8.5 LPA",
      color: "from-orange-500/10 to-orange-500/5",
      accent: "bg-orange-500"
    },
    {
      name: "Mechanical Engineering",
      icon: <Compass className="text-red-500" />,
      stats: "88%",
      package: "7.2 LPA",
      color: "from-red-500/10 to-red-500/5",
      accent: "bg-red-500"
    },
    {
      name: "Civil Engineering",
      icon: <Building2 className="text-emerald-500" />,
      stats: "85%",
      package: "6.5 LPA",
      color: "from-emerald-500/10 to-emerald-500/5",
      accent: "bg-emerald-500"
    },
    {
      name: "Architecture",
      icon: <Microscope className="text-purple-500" />,
      stats: "90%",
      package: "6.8 LPA",
      color: "from-purple-500/10 to-purple-500/5",
      accent: "bg-purple-500"
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-mits-maroon font-bold text-sm uppercase tracking-widest mb-4">Academic Excellence</h2>
          <h3 className="text-4xl font-bold text-gray-900 mb-6">Our <span className="text-mits-maroon">Departments</span></h3>
          <p className="text-gray-600">Explore our diverse range of engineering and architecture programs designed to foster innovation and technical mastery.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {depts.map((dept, index) => (
            <motion.div
              key={dept.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`relative group rounded-[2rem] p-8 border border-gray-100 bg-gradient-to-br ${dept.color} transition-all duration-500 cursor-pointer`}
            >
              <div className="flex items-start justify-between mb-8">
                <div className="p-4 bg-white rounded-2xl shadow-sm group-hover:shadow-md transition-all">
                  {dept.icon}
                </div>
                <div className={`w-12 h-1 ${dept.accent} rounded-full opacity-30 group-hover:opacity-100 transition-all`} />
              </div>

              <h4 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-mits-maroon transition-colors">{dept.name}</h4>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-500">Placement Rate</span>
                  <span className="text-sm font-bold text-gray-900">{dept.stats}</span>
                </div>
                <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: dept.stats }}
                    viewport={{ once: true }}
                    className={`h-full ${dept.accent}`} 
                  />
                </div>
              </div>

              {/* Hover Stats Snippet */}
              <div className="absolute inset-x-0 bottom-0 p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-white/80 backdrop-blur-md rounded-b-[2rem] border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Avg. Package</div>
                    <div className="text-lg font-bold text-mits-maroon">{dept.package}</div>
                  </div>
                  <button className={`w-10 h-10 rounded-full ${dept.accent} text-white flex items-center justify-center shadow-lg`}>
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DepartmentCards;
