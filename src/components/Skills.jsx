import React from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Wrench, Terminal } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Code className="w-5 h-5 text-cyber-cyan" />,
      skills: [
        { name: 'React.js', level: 90 },
        { name: 'JavaScript ES6+', level: 85 },
        { name: 'HTML5 & CSS3', level: 95 },
        { name: 'Responsive Design', level: 90 },
      ],
    },
    {
      title: 'Backend & Core CS',
      icon: <Server className="w-5 h-5 text-cyber-blue" />,
      skills: [
        { name: 'Java', level: 90 },
        { name: 'Node.js & Express.js', level: 85 },
        { name: 'MongoDB', level: 85 },
        { name: 'Socket.IO (Real-time)', level: 80 },
        { name: 'DSA & OOP', level: 85 },
        { name: 'REST APIs & JWT', level: 90 },
      ],
    },
    {
      title: 'Tools & DevOps',
      icon: <Wrench className="w-5 h-5 text-cyber-cyan" />,
      skills: [
        { name: 'Git & GitHub', level: 85 },
        { name: 'Postman', level: 85 },
        { name: 'Hugging Face APIs', level: 80 },
        { name: 'VS Code', level: 90 },
        { name: 'Browser DevTools', level: 85 },
      ],
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: 'easeOut' } 
    },
  };

  return (
    <section id="skills" className="scroll-section border-t border-cyber-white/5 relative">
      {/* Background neon glows */}
      <div className="absolute top-[10%] right-[10%] w-[350px] h-[350px] rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[10%] left-[10%] w-[350px] h-[350px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto z-10 w-full">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-console text-cyber-cyan uppercase tracking-[0.25em] mb-2">// 02. TECH MATRIX</h2>
          <h3 className="text-3xl md:text-5xl font-display font-black text-cyber-white">
            Technical Capabilities
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-blue mx-auto mt-4 rounded-full shadow-[0_0_8px_#00F5FF]"></div>
        </div>

        {/* Skill Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {skillCategories.map((category, index) => (
            <motion.div 
              key={index} 
              variants={cardVariants}
              className="glass-card rounded-xl border-cyber-white/5 p-6 flex flex-col justify-between hover:border-cyber-cyan/35 hover:shadow-[0_0_20px_rgba(0,245,255,0.05)] transition-all duration-300 group"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 border-b border-cyber-white/5 pb-4 mb-4">
                  <div className="p-2 rounded-lg bg-cyber-navy/40 border border-cyber-white/5 text-cyber-cyan group-hover:scale-105 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h4 className="font-display font-bold text-sm sm:text-base text-cyber-white tracking-wide">
                    {category.title}
                  </h4>
                </div>

                {/* Skill List */}
                <div className="flex flex-col gap-4">
                  {category.skills.map((skill, sIndex) => (
                    <div key={sIndex} className="flex flex-col gap-1.5 text-left">
                      <div className="flex justify-between items-center text-xs font-console">
                        <span className="text-cyber-gray hover:text-cyber-white transition-colors">{skill.name}</span>
                      </div>
                      
                      {/* Custom Progress Bar */}
                      <div className="w-full h-1.5 bg-[#0b1424] rounded-full overflow-hidden border border-cyber-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.1 + (sIndex * 0.05), ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple shadow-[0_0_8px_#00F5FF]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Console Info Footer */}
              <div className="mt-6 border-t border-cyber-white/5 pt-3 flex items-center justify-between text-[9px] font-console text-cyber-gray/40">
                <span className="flex items-center gap-1"><Terminal className="w-3 h-3 text-cyber-cyan" /> active_mod</span>
                <span>sys_loaded</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
