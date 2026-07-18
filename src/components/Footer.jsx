import React from 'react';
import { Terminal } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-cyber-white/5 py-8 bg-[#03060b]/60 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Logo and branding */}
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyber-cyan" />
          <span className="font-display font-semibold text-sm tracking-wider text-cyber-white">
            SRIKAPIL <span className="text-cyber-cyan">//</span>
          </span>
        </div>

        {/* Copyright details */}
        <div className="text-center">
          <p className="text-[11px] font-console text-cyber-gray/50">
            © {currentYear} SriKapil Pillutla. All rights reserved. 
          </p>
          <p className="text-[9px] font-console text-cyber-gray/30 mt-0.5">
            Built with passion, React, Tailwind CSS, Framer Motion, and Futuristic AI Console layouts.
          </p>
        </div>

        {/* System node indicator */}
        <div className="flex items-center gap-1.5 text-[10px] font-console text-cyber-cyan/50">
          <div className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse"></div>
          <span>SECURE CORE v2.0 // ESTABLISHED</span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
