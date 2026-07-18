import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Send, Flame, ArrowRight, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, YoutubeIcon } from './SocialIcons';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  const socials = [
    { icon: <LinkedinIcon className="w-5 h-5" />, label: 'LinkedIn', url: 'https://www.linkedin.com/in/srikapil118', color: 'hover:text-blue-400 hover:border-blue-400/40 hover:shadow-blue-500/5' },
    { icon: <GithubIcon className="w-5 h-5" />, label: 'GitHub', url: 'https://github.com/Kapil-118', color: 'hover:text-cyber-cyan hover:border-cyber-cyan/40 hover:shadow-cyber-cyan/5' },
    { icon: <Flame className="w-5 h-5 animate-pulse" />, label: 'LeetCode', url: 'https://leetcode.com/u/SriKapil/', color: 'hover:text-orange-400 hover:border-orange-400/40 hover:shadow-orange-500/5' },
    { icon: <YoutubeIcon className="w-5 h-5" />, label: 'YouTube', url: 'https://youtube.com/@growwithusmusic', color: 'hover:text-red-400 hover:border-red-400/40 hover:shadow-red-500/5' },
  ];

  return (
    <section id="contact" className="scroll-section border-t border-cyber-white/5 relative">
      {/* Background ambient highlights */}
      <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto z-10 w-full">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-console text-cyber-cyan uppercase tracking-[0.25em] mb-2">// 07. COMMUNICATION GATEWAY</h2>
          <h3 className="text-3xl md:text-5xl font-display font-black text-cyber-white">
            Get In Touch
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-blue mx-auto mt-4 rounded-full shadow-[0_0_8px_#00F5FF]"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch text-left">
          {/* Left Column: Direct Info & Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-6">
              <h4 className="font-display font-extrabold text-2xl text-cyber-white">
                Contact Hub
              </h4>
              <p className="text-cyber-gray/80 text-sm md:text-base leading-relaxed font-sans">
                Have a project concept, mentorship opportunity, or want to discuss full-stack & AI integrations? Drop a message in the communication pipeline or reach out directly.
              </p>

              {/* Direct Details */}
              <div className="flex flex-col gap-4 mt-4">
                <a 
                  href="mailto:srikapilict@gmail.com" 
                  className="flex items-center gap-4 p-4 rounded-xl glass-card border-cyber-white/5 hover:border-cyber-cyan/35 hover:shadow-[0_0_15px_rgba(0,245,255,0.05)] transition-all duration-300 group"
                >
                  <div className="p-3 rounded-lg bg-cyber-navy/40 border border-cyber-white/5 text-cyber-cyan group-hover:scale-105 transition-transform duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-[10px] font-console text-cyber-gray uppercase">Email Address</h5>
                    <p className="font-display font-bold text-sm text-cyber-white mt-0.5 group-hover:text-cyber-cyan transition-colors">srikapilict@gmail.com</p>
                  </div>
                </a>

                <div 
                  className="flex items-center gap-4 p-4 rounded-xl glass-card border-cyber-white/5 hover:border-cyber-purple/35 hover:shadow-[0_0_15px_rgba(139,92,246,0.05)] transition-all duration-300 group"
                >
                  <div className="p-3 rounded-lg bg-cyber-navy/40 border border-cyber-white/5 text-cyber-purple group-hover:scale-105 transition-transform duration-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-[10px] font-console text-cyber-gray uppercase">Location Vectors</h5>
                    <p className="font-display font-bold text-sm text-cyber-white mt-0.5">
                      Guntur, AP // Thanjavur, TN
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div>
              <h4 className="font-display font-bold text-xs text-cyber-gray/60 uppercase tracking-widest mb-4">&gt; Digital Coordinates</h4>
              <div className="grid grid-cols-2 gap-4">
                {socials.map((soc, index) => (
                  <a
                    key={index}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 p-3 rounded-lg glass-card border-cyber-white/5 transition-all duration-300 group ${soc.color}`}
                  >
                    <div className="p-1.5 rounded bg-cyber-bg border border-cyber-white/5 text-cyber-gray group-hover:text-inherit group-hover:scale-105 transition-all duration-300">
                      {soc.icon}
                    </div>
                    <span className="font-display font-semibold text-xs text-cyber-gray group-hover:text-cyber-white transition-colors">
                      {soc.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Glow Inputs Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-xl border-cyber-white/5 p-8 relative overflow-hidden h-full flex flex-col justify-between">
              {/* Top border decoration */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple" />

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Form Header */}
                <div className="flex items-center justify-between border-b border-cyber-white/5 pb-4 mb-2">
                  <span className="font-console text-xs text-cyber-cyan font-bold tracking-wider">&gt; Send Secure Message</span>
                  <span className="text-[9px] font-console text-cyber-gray/40">aes-256_ready</span>
                </div>

                {/* Name Input */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="font-console text-[10px] text-cyber-gray uppercase tracking-wider">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-lg bg-cyber-navy/20 border border-cyber-white/5 text-cyber-white placeholder:text-cyber-gray/30 text-sm focus:outline-none focus:border-cyber-cyan/50 focus:shadow-[0_0_15px_rgba(0,245,255,0.08)] transition-all duration-300"
                  />
                </div>

                {/* Email Input */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="font-console text-[10px] text-cyber-gray uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="srikapilict@gmail.com"
                    className="w-full px-4 py-3 rounded-lg bg-cyber-navy/20 border border-cyber-white/5 text-cyber-white placeholder:text-cyber-gray/30 text-sm focus:outline-none focus:border-cyber-cyan/50 focus:shadow-[0_0_15px_rgba(0,245,255,0.08)] transition-all duration-300"
                  />
                </div>

                {/* Message Input */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="font-console text-[10px] text-cyber-gray uppercase tracking-wider">Message Payload</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    placeholder="Write details of mentorship project or query here..."
                    className="w-full px-4 py-3 rounded-lg bg-cyber-navy/20 border border-cyber-white/5 text-cyber-white placeholder:text-cyber-gray/30 text-sm focus:outline-none focus:border-cyber-purple/50 focus:shadow-[0_0_15px_rgba(139,92,246,0.08)] transition-all duration-300 resize-none"
                  />
                </div>

                {/* Form Buttons */}
                <div className="flex flex-wrap gap-4 mt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting || submitSuccess}
                    className="flex-1 py-3 px-6 rounded-lg bg-gradient-to-r from-cyber-cyan to-cyber-blue text-cyber-bg font-display font-bold hover:shadow-[0_0_20px_rgba(0,245,255,0.3)] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 shrink-0"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 rounded-full border-2 border-cyber-bg border-t-transparent animate-spin"></span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => {
                      alert("Opening hire proposal request: please email details directly to srikapilict@gmail.com!");
                    }}
                    className="py-3 px-6 rounded-lg border border-cyber-purple/35 glass-panel text-cyber-purple hover:border-cyber-purple/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.1)] hover:text-cyber-white font-display font-bold transition-all duration-300"
                  >
                    Hire Me
                  </button>
                </div>

                {/* Success Message Banner */}
                <AnimatePresence>
                  {submitSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-3.5 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-console flex items-center gap-2.5 mt-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-green-400" />
                      <span>Message successfully dispatched into the queue pipeline. SriKapil will respond shortly.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
