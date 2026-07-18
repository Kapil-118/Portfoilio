import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Compass, Sparkles, MapPin } from 'lucide-react';

const Timeline = () => {
  const timelineItems = [
    {
      type: 'education',
      title: 'B.Tech in Information and Communication Technology',
      organization: 'SASTRA Deemed University',
      location: 'Thanjavur, Tamil Nadu',
      date: '2023 – 2027',
      metric: 'B.Tech Candidate',
      desc: 'Rigorous coursework focused on information frameworks, computer networks, data structures, algorithms, and application architectures.',
      icon: <GraduationCap className="w-5 h-5 text-cyber-cyan" />,
      color: 'cyber-cyan',
    },
    {
      type: 'certification',
      title: 'Oracle AI Foundations Associate',
      organization: 'Oracle University',
      location: 'Online Credential',
      date: '2024',
      metric: 'Certified',
      desc: 'Demonstrated proficiency in artificial intelligence core concepts, machine learning pipelines, deep neural architectures, and cognitive workflow deployments.',
      icon: <Award className="w-5 h-5 text-cyber-purple" />,
      color: 'cyber-purple',
    },
    {
      type: 'program',
      title: 'Quantum Fundamentals Program',
      organization: 'Qubitech & WISER',
      location: 'Global Cohort',
      date: '2024',
      metric: 'Top 5% (Top 3,000 / 65,000+)',
      desc: 'Mastered introductory quantum mechanics, quantum gates, circuit building, and algorithmic modeling in quantum computation workspaces.',
      icon: <Compass className="w-5 h-5 text-cyber-blue" />,
      color: 'cyber-blue',
    }
  ];

  return (
    <section id="timeline" className="scroll-section border-t border-cyber-white/5 relative">
      {/* Background neon glows */}
      <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto z-10 w-full text-left">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-xs font-console text-cyber-cyan uppercase tracking-[0.25em] mb-2">// 04. CHRONICLES</h2>
          <h3 className="text-3xl md:text-5xl font-display font-black text-cyber-white">
            Education & Certifications
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-blue mx-auto mt-4 rounded-full shadow-[0_0_8px_#00F5FF]"></div>
        </div>

        {/* Timeline Path Structure */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main vertical connector wire */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyber-cyan via-cyber-purple to-cyber-blue/20 -translate-x-[1px]" />

          {/* Timeline Nodes */}
          <div className="flex flex-col gap-12 md:gap-16">
            {timelineItems.map((item, idx) => {
              const isEven = idx % 2 === 0;
              
              // Colors configuration
              const activeBorderColor = item.color === 'cyber-cyan' 
                ? 'group-hover:border-cyber-cyan/40 group-hover:shadow-[0_0_15px_rgba(0,245,255,0.1)]' 
                : item.color === 'cyber-purple'
                ? 'group-hover:border-cyber-purple/40 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.1)]'
                : 'group-hover:border-cyber-blue/40 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.1)]';

              return (
                <div key={idx} className="relative flex flex-col md:flex-row items-start md:items-center">
                  
                  {/* Timeline node marker */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      className={`w-10 h-10 rounded-full bg-cyber-bg border-2 flex items-center justify-center shadow-lg ${
                        item.color === 'cyber-cyan' 
                          ? 'border-cyber-cyan shadow-cyber-cyan/10 text-cyber-cyan' 
                          : item.color === 'cyber-purple' 
                          ? 'border-cyber-purple shadow-cyber-purple/10 text-cyber-purple' 
                          : 'border-cyber-blue shadow-cyber-blue/10 text-cyber-blue'
                      }`}
                    >
                      {item.icon}
                    </motion.div>
                  </div>

                  {/* Left Column (Desktop Left) */}
                  <div className={`w-full md:w-1/2 pl-14 md:pl-0 md:pr-12 ${isEven ? 'block' : 'hidden md:block'}`}>
                    {isEven ? (
                      <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className={`glass-card p-6 md:p-8 rounded-xl border-cyber-white/5 hover:border-cyber-cyan/35 group hover:shadow-[0_0_20px_rgba(0,245,255,0.02)] transition-all duration-300 md:text-right ${activeBorderColor}`}
                      >
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between md:flex-row-reverse">
                            <span className={`text-[10px] font-console font-bold tracking-widest uppercase ${
                              item.color === 'cyber-cyan' ? 'text-cyber-cyan' : item.color === 'cyber-purple' ? 'text-cyber-purple' : 'text-cyber-blue'
                            }`}>{item.type}</span>
                            <span className="text-[10px] font-console text-cyber-gray/60">{item.date}</span>
                          </div>
                          <h4 className="font-display font-extrabold text-base md:text-lg text-cyber-white mt-1 group-hover:text-cyber-cyan transition-colors">
                            {item.title}
                          </h4>
                          <p className="font-display font-bold text-xs text-cyber-gray">{item.organization}</p>
                          <div className="flex items-center gap-1.5 text-[10px] text-cyber-gray/60 font-console mt-1 md:justify-end">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{item.location}</span>
                          </div>
                          
                          <p className="text-xs text-cyber-gray/80 leading-relaxed font-sans mt-3 border-t border-cyber-white/5 pt-3">
                            {item.desc}
                          </p>

                          {/* Timeline Card Footer Metric badge */}
                          <div className="mt-4 flex items-center gap-2 md:justify-end">
                            <Sparkles className="w-3.5 h-3.5 text-cyber-cyan" />
                            <span className="text-[11px] font-console font-bold text-cyber-cyan bg-cyber-cyan/5 border border-cyber-cyan/25 px-2 py-0.5 rounded">
                              {item.metric}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="h-0 md:h-auto" />
                    )}
                  </div>

                  {/* Right Column (Desktop Right) */}
                  <div className={`w-full md:w-1/2 pl-14 md:pl-12 ${!isEven ? 'block' : 'hidden md:block'}`}>
                    {!isEven ? (
                      <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className={`glass-card p-6 md:p-8 rounded-xl border-cyber-white/5 hover:border-cyber-purple/35 group hover:shadow-[0_0_20px_rgba(0,245,255,0.02)] transition-all duration-300 text-left ${activeBorderColor}`}
                      >
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between">
                            <span className={`text-[10px] font-console font-bold tracking-widest uppercase ${
                              item.color === 'cyber-cyan' ? 'text-cyber-cyan' : item.color === 'cyber-purple' ? 'text-cyber-purple' : 'text-cyber-blue'
                            }`}>{item.type}</span>
                            <span className="text-[10px] font-console text-cyber-gray/60">{item.date}</span>
                          </div>
                          <h4 className="font-display font-extrabold text-base md:text-lg text-cyber-white mt-1 group-hover:text-cyber-purple transition-colors">
                            {item.title}
                          </h4>
                          <p className="font-display font-bold text-xs text-cyber-gray">{item.organization}</p>
                          <div className="flex items-center gap-1.5 text-[10px] text-cyber-gray/60 font-console mt-1">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{item.location}</span>
                          </div>
                          
                          <p className="text-xs text-cyber-gray/80 leading-relaxed font-sans mt-3 border-t border-cyber-white/5 pt-3">
                            {item.desc}
                          </p>

                          <div className="mt-4 flex items-center gap-2">
                            <Sparkles className="w-3.5 h-3.5 text-cyber-purple" />
                            <span className="text-[11px] font-console font-bold text-cyber-purple bg-cyber-purple/5 border border-cyber-purple/25 px-2 py-0.5 rounded">
                              {item.metric}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="h-0 md:h-auto" />
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
