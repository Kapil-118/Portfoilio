import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ArrowRight } from 'lucide-react';

const Hero = () => {
  const roles = [
    'Full Stack Developer',
    'Java & MERN Expert',
    'Problem Solver',
    'AI Enthusiast'
  ];
  
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentFullText = roles[roleIndex];
    
    // Typing speed control
    const typeSpeed = isDeleting ? 40 : 85;
    
    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        if (displayText === currentFullText) {
          // Stay on word for a bit before deleting
          timer = setTimeout(() => setIsDeleting(true), 1800);
          return;
        }
      } else {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }
      
      timer = setTimeout(handleTyping, typeSpeed);
    };

    timer = setTimeout(handleTyping, typeSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 cyber-grid z-0 opacity-40"></div>
      
      {/* Ambient background glow */}
      <div className="absolute top-[20%] left-[20%] w-[350px] h-[350px] rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[20%] right-[20%] w-[450px] h-[450px] rounded-full bg-cyber-purple/5 blur-[150px] pointer-events-none z-0"></div>

      {/* Grid movement particles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            y: [0, -30, 0],
            opacity: [0.15, 0.35, 0.15]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-10 w-2 h-2 bg-cyber-cyan rounded-full shadow-[0_0_10px_#00F5FF]"
        />
        <motion.div 
          animate={{ 
            y: [0, 40, 0],
            opacity: [0.1, 0.25, 0.1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear", delay: 2 }}
          className="absolute top-1/3 right-1/4 w-3.5 h-3.5 bg-cyber-blue rounded-full shadow-[0_0_12px_#3B82F6]"
        />
        <motion.div 
          animate={{ 
            x: [0, -50, 0],
            opacity: [0.05, 0.2, 0.05]
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear", delay: 4 }}
          className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-cyber-purple rounded-full shadow-[0_0_10px_#8B5CF6]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Side: Text Details */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          {/* Tagline pill spacer */}
          <div className="mt-8"></div>

          {/* Main Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-display font-black text-cyber-white tracking-tight mb-4"
          >
            SriKapil <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple">Pillutla</span>
          </motion.h1>

          {/* Subtitle / Roles Typing */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="h-10 text-xl md:text-2xl font-display font-semibold text-cyber-gray mb-6 flex items-center"
          >
            <span>&gt; </span>
            <span className="text-cyber-cyan ml-2">{displayText}</span>
            <span className="animate-pulse font-light text-cyber-cyan">|</span>
          </motion.div>

          {/* Tagline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-base md:text-lg text-cyber-gray/80 max-w-xl mb-10 leading-relaxed font-sans"
          >
            Specialized in Full Stack Web Development and the MERN stack. Active AI Enthusiast and Quantum Foundations Associate focused on building high-performance systems and intelligent digital solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => handleScrollTo('projects')}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyber-cyan to-cyber-blue text-cyber-bg font-display font-bold hover:shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all duration-300 flex items-center gap-2 group"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleScrollTo('contact')}
              className="px-6 py-3 rounded-lg border border-cyber-purple/20 glass-panel text-cyber-purple hover:border-cyber-purple/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.1)] hover:text-cyber-white transition-all duration-300"
            >
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* Right Side: Portrait Image Display */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:col-span-5 flex items-center justify-center relative w-full h-[380px] sm:h-[480px] lg:h-full select-none"
        >
          {/* Cyber Halo/Glow Background effects */}
          <div className="absolute w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] rounded-full bg-gradient-to-tr from-cyber-cyan/15 via-cyber-purple/5 to-cyber-blue/15 blur-3xl -z-10 animate-pulse-slow"></div>
          

          {/* Profile Image (high quality as-is cutout layout) */}
          <img
            src="/srikapil_profile.png"
            alt="SriKapil Pillutla"
            className="w-auto h-full max-h-[350px] sm:max-h-[440px] lg:max-h-[480px] object-contain filter drop-shadow-[0_0_25px_rgba(0,245,255,0.18)] z-10 transition-transform duration-500 hover:scale-[1.02]"
            loading="eager"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
