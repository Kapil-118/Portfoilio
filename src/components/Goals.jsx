import React from 'react';
import { motion } from 'framer-motion';
import { Target, Send, ShieldAlert, Cpu } from 'lucide-react';

const Goals = () => {
  return (
    <section id="goals" className="scroll-section border-t border-cyber-white/5 relative py-12 md:py-16">
      {/* Background neon glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-4xl mx-auto z-10 w-full px-4 text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-xl border-cyber-purple/20 p-8 md:p-12 relative overflow-hidden group hover:border-cyber-purple/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.05)] transition-all duration-300"
        >
          {/* Decorative terminal grids */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyber-purple/5 via-transparent to-transparent opacity-50 z-0"></div>

          <div className="relative z-10">
            {/* Top Badge */}
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 rounded-lg bg-cyber-purple/10 border border-cyber-purple/35 text-cyber-purple">
                <Target className="w-5 h-5 animate-pulse" />
              </div>
              <span className="font-console text-xs text-cyber-purple uppercase tracking-[0.2em] font-semibold">
                // MISSION OBJECTIVE
              </span>
            </div>

            {/* Core Goal Statement */}
            <h4 className="text-xl sm:text-2xl md:text-3xl font-display font-black text-cyber-white leading-snug">
              "Seeking opportunities as a <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple">Full Stack Developer</span> in the Application Development Track where I can contribute to high-performance systems, learn continuously, and build impactful digital solutions."
            </h4>

            {/* Sub details / console metadata */}
            <div className="mt-8 border-t border-cyber-white/5 pt-6 flex flex-wrap gap-4 items-center justify-between text-[10px] font-console text-cyber-gray/50">
              <span className="flex items-center gap-1"><Cpu className="w-3.5 h-3.5 text-cyber-purple" /> Target: Full-Stack System Architectures</span>
              <span>Loc: AP & TN / Remote</span>
              <span>Available: 2027 (Pre-grad internships active)</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Goals;
