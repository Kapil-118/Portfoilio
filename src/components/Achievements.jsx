import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, Flame, Play, Eye, Users } from 'lucide-react';
import { YoutubeIcon } from './SocialIcons';

const Achievements = () => {
  const achievements = [
    {
      category: 'ALGORITHMIC ENDEAVORS',
      title: 'LeetCode Coding Milestones',
      metric: '50-Day Badge',
      detail: '75+ DSA problems solved',
      desc: 'Active daily coding habits focusing on arrays, sorting, dynamic programming, hashing, and tree structures.',
      icon: <Flame className="w-6 h-6 text-orange-500 animate-pulse" />,
      subdetails: ['75+ Problems Solved', 'Active streak badge'],
      color: 'from-orange-500/20 to-yellow-500/20',
      borderColor: 'group-hover:border-orange-500/30',
    },
    {
      category: 'TECHNICAL ADVOCACY',
      title: 'YouTube Creator — Grow With Us',
      metric: '270+ Subscribers',
      detail: '22K+ Total Views',
      desc: 'Publishing deep dives into complex technology fields including Operating Systems, Java Programming foundations, and Quantum Computing.',
      icon: <YoutubeIcon className="w-6 h-6 text-red-500" />,
      subdetails: ['22,000+ views', 'Topics: OS, Java, Quantum'],
      color: 'from-red-500/20 to-pink-500/20',
      borderColor: 'group-hover:border-red-500/30',
    },
    {
      category: 'CULTURAL INFLUENCE',
      title: 'Telugu Sahithi Samithi Leader',
      metric: 'Cultural Champion',
      detail: 'Rangasthalam Winner',
      desc: 'Active leadership in SASTRA cultural clubs. Won first place at Rangasthalam, runner-up at Jaathiratnalu, and directed plays for CARPEDIUM 2025.',
      icon: <Trophy className="w-6 h-6 text-yellow-500" />,
      subdetails: ['Winner — Rangasthalam', 'Runner-up — Jaathiratnalu', 'CARPEDIUM 2025 director'],
      color: 'from-yellow-500/20 to-amber-500/20',
      borderColor: 'group-hover:border-yellow-500/30',
    }
  ];

  return (
    <section id="achievements" className="scroll-section border-t border-cyber-white/5 relative">
      {/* Background ambient highlights */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto z-10 w-full text-left">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-console text-cyber-cyan uppercase tracking-[0.25em] mb-2">// 05. SPOTLIGHTS</h2>
          <h3 className="text-3xl md:text-5xl font-display font-black text-cyber-white">
            Honors & Achievements
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-blue mx-auto mt-4 rounded-full shadow-[0_0_8px_#00F5FF]"></div>
        </div>

        {/* Spotlight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`group glass-card rounded-xl border border-cyber-white/5 p-6 flex flex-col justify-between hover:shadow-[0_0_20px_rgba(255,255,255,0.02)] transition-all duration-500 relative overflow-hidden`}
            >
              {/* Card Gradient background glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-40 transition-opacity duration-500 z-0`} />
              
              <div className="relative z-10">
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                  <span className="font-console text-[10px] text-cyber-cyan tracking-wider font-bold">
                    {item.category}
                  </span>
                  <div className="p-2.5 rounded-lg bg-cyber-bg border border-cyber-white/5 shadow-inner">
                    {item.icon}
                  </div>
                </div>

                {/* Title */}
                <h4 className="font-display font-black text-lg md:text-xl text-cyber-white group-hover:text-cyber-cyan transition-colors">
                  {item.title}
                </h4>

                {/* Description */}
                <p className="text-xs text-cyber-gray/80 leading-relaxed font-sans mt-4">
                  {item.desc}
                </p>
              </div>

              {/* Sub-Metrics list */}
              <div className="relative z-10 mt-8 pt-4 border-t border-cyber-white/5 flex flex-col gap-2">
                {item.subdetails.map((sub, sIdx) => (
                  <div key={sIdx} className="flex items-center gap-2 text-[11px] font-console text-cyber-white">
                    <div className="w-1 h-1 rounded-full bg-cyber-cyan"></div>
                    <span>{sub}</span>
                  </div>
                ))}
                
                {/* Spotlight metrics badge */}
                <div className="mt-4 flex items-center justify-between text-[10px] font-console text-cyber-gray/40">
                  <span className="text-cyber-cyan font-bold bg-cyber-cyan/5 border border-cyber-cyan/25 px-2 py-0.5 rounded shadow">
                    {item.metric}
                  </span>
                  <span>{item.detail}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
