import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Brain, Zap, CheckCircle2, User, Cpu } from 'lucide-react';

const About = () => {
  const traits = [
    { icon: <Zap className="w-5 h-5 text-cyber-cyan" />, title: 'Fast Learner', desc: 'Adapts rapidly to new frameworks, languages, and technical environments.' },
    { icon: <Cpu className="w-5 h-5 text-cyber-purple" />, title: 'Cross-Module Collaborator', desc: 'Works across development tracks from frontend UI to custom AI microservices.' },
    { icon: <Brain className="w-5 h-5 text-cyber-blue" />, title: 'Problem Solver', desc: 'Approaches complex algorithmic problems with structured logic and clean solutions.' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="scroll-section border-t border-cyber-white/5 relative">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyber-blue/5 blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-console text-cyber-cyan uppercase tracking-[0.25em] mb-2">// 01. IDENTITY DOSSIER</h2>
          <h3 className="text-3xl md:text-5xl font-display font-black text-cyber-white">
            About SriKapil Pillutla
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-blue mx-auto mt-4 rounded-full shadow-[0_0_8px_#00F5FF]"></div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Left Column: Bio & Traits */}
          <div className="lg:col-span-7 flex flex-col gap-8 text-left">
            <motion.div variants={itemVariants} className="glass-card p-8 rounded-xl border-cyber-cyan/10">
              <div className="flex items-center gap-3 mb-4">
                <User className="w-5 h-5 text-cyber-cyan" />
                <h4 className="font-display font-bold text-lg text-cyber-white">Professional Bio</h4>
              </div>
              <p className="text-cyber-gray/80 leading-relaxed font-sans text-sm md:text-base">
                Hi, I’m SriKapil Pillutla, a passionate Full Stack Developer focused on building modern, scalable, and user-friendly web applications. I enjoy turning complex ideas into high-performance digital solutions through clean code and robust architecture. I specialize in backend efficiency, real-time communication, and integrating AI workflows into full-stack ecosystems.
              </p>
            </motion.div>

            {/* Traits list */}
            <motion.div variants={itemVariants} className="flex flex-col gap-4">
              <h4 className="font-display font-bold text-base text-cyber-cyan mb-2 uppercase tracking-wider font-semibold">&gt; Key Strengths</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {traits.map((trait, index) => (
                  <div 
                    key={index} 
                    className="glass-card p-5 rounded-lg border-cyber-white/5 hover:border-cyber-cyan/35 transition-all duration-300 flex flex-col gap-3 group"
                  >
                    <div className="p-2 rounded-lg bg-cyber-bg border border-cyber-white/5 w-fit group-hover:scale-110 transition-transform duration-300">
                      {trait.icon}
                    </div>
                    <h5 className="font-display font-bold text-sm text-cyber-white">{trait.title}</h5>
                    <p className="text-[11px] text-cyber-gray leading-normal">{trait.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Premium Profile Dossier Card */}
          <motion.div 
            variants={itemVariants} 
            className="lg:col-span-5 relative group"
          >
            {/* Ambient card outline glow */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyber-cyan to-cyber-purple rounded-xl opacity-20 group-hover:opacity-45 transition duration-500 blur-sm"></div>
            
            <div className="relative glass-card rounded-xl p-8 border-cyber-white/10 flex flex-col gap-6 text-left">
              <div className="flex items-center justify-between border-b border-cyber-white/5 pb-4">
                <span className="font-console text-xs text-cyber-cyan">DOSSIER ID: #SKP-DEV</span>
                <span className="flex items-center gap-1.5 font-console text-[10px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></div> ACTIVE
                </span>
              </div>

              {/* Education block */}
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-lg bg-cyber-navy/40 border border-cyber-cyan/20 text-cyber-cyan">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-console text-cyber-gray uppercase">Education</h4>
                  <p className="font-display font-bold text-sm text-cyber-white mt-1">B.Tech in Information and Communication Technology</p>
                  <p className="text-xs text-cyber-cyan mt-0.5">SASTRA Deemed University</p>
                  <p className="text-[11px] text-cyber-gray mt-0.5">2023 – 2027</p>
                </div>
              </div>

              {/* Focus Area */}
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-lg bg-cyber-navy/40 border border-cyber-blue/20 text-cyber-blue">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-console text-cyber-gray uppercase">Core Focus Area</h4>
                  <p className="font-display font-bold text-sm text-cyber-white mt-1">Web Dev, MRI Projects & Quantum</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-[10px] font-console bg-cyber-navy border border-cyber-white/5 px-2 py-0.5 rounded text-cyber-gray">Full-Stack Web Dev</span>
                    <span className="text-[10px] font-console bg-cyber-navy border border-cyber-white/5 px-2 py-0.5 rounded text-cyber-gray">Synthetic MRI</span>
                    <span className="text-[10px] font-console bg-cyber-navy border border-cyber-white/5 px-2 py-0.5 rounded text-cyber-gray">Quantum Fundamentals</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
