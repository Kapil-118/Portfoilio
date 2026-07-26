import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Lock } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Aspira',
      subtitle: 'Student Mentorship & Collaboration Platform',
      desc: 'Engineered a scalable full-stack MERN application centralizing mentorship, real-time messaging using Socket.IO, and a Lost & Found ecosystem. Integrated an AI Resume Summarizer using NLP (Facebook BART, PyMuPDF) and deployed the AI model as an independent microservice. Secured using JWT authentication while optimizing performance using MongoDB Atlas indexing.',
      image: '/aspira.jpg',
      tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.IO', 'JWT', 'Hugging Face BART'],
      github: 'https://github.com/Kapil-118/Aspira2.0',
      live: 'https://aspira20.vercel.app/',
      featured: true,
    },
    {
      id: 2,
      title: 'Synthetic MRI Generation',
      subtitle: 'Dementia Detection DL Pipeline',
      desc: 'Developed a deep learning pipeline using PyTorch and DDPM to generate synthetic MRI scans. Built an automated medical imaging pipeline handling over 34,000 images while achieving an 88.07% disease classification accuracy.',
      image: '/mri.jpg',
      tags: ['Python', 'PyTorch', 'Deep Learning', 'DDPM', 'Image Processing'],
      github: 'https://github.com/Kapil-118/synthetic-mri',
      featured: true,
    }
  ];

  const upcomingProjects = [
    {
      title: 'NeuralQuest — Agentic RAG Platform',
      desc: 'Engineered an autonomous agentic workspace combining LangChain memory systems, vector databases (ChromaDB), and custom Hugging Face embeddings to index and semantic-search massive documentation archives.',
      tag: 'Coming Soon'
    },
    {
      title: 'Task Management System',
      desc: 'Collaborative task planner with Kanban views, subtasks hierarchy, and WebSockets-driven real-time updates.',
      tag: 'Coming Soon'
    }
  ];

  // Mouse follow glow effect handler
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [activeCard, setActiveCard] = useState(null);

  const handleMouseMove = (e, index) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
    setActiveCard(index);
  };

  const handleMouseLeave = () => {
    setActiveCard(null);
  };

  return (
    <section id="projects" className="scroll-section border-t border-cyber-white/5 relative">
      {/* Background ambient highlights */}
      <div className="absolute top-[30%] left-[5%] w-[450px] h-[450px] rounded-full bg-cyber-cyan/5 blur-[150px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[20%] right-[5%] w-[450px] h-[450px] rounded-full bg-cyber-purple/5 blur-[150px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto z-10 w-full">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-console text-cyber-cyan uppercase tracking-[0.25em] mb-2">// 03. COMPLETED BUILDS</h2>
          <h3 className="text-3xl md:text-5xl font-display font-black text-cyber-white">
            Engineering Projects
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-blue mx-auto mt-4 rounded-full shadow-[0_0_8px_#00F5FF]"></div>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseLeave={handleMouseLeave}
              style={{
                '--mouse-x': activeCard === idx ? `${coords.x}px` : '50%',
                '--mouse-y': activeCard === idx ? `${coords.y}px` : '50%',
              }}
              className="relative glass-card rounded-xl border-cyber-white/5 overflow-hidden flex flex-col group/card hover:border-cyber-cyan/40 hover:shadow-[0_0_30px_rgba(0,245,255,0.05)] transition-all duration-300 animated-bg-radial"
            >
              {/* Image Showcase */}
              <div className="relative w-full h-[220px] overflow-hidden border-b border-cyber-white/5 bg-cyber-bg">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-700 opacity-80 group-hover/card:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-transparent to-transparent opacity-80" />
                
                {/* Tech icon decoration overlay */}
                <div className="absolute top-4 right-4 p-2 rounded-lg bg-cyber-bg/80 border border-cyber-white/10 text-cyber-cyan opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between text-left">
                <div>
                  {/* Title & Subtitle */}
                  <span className="font-console text-xs text-cyber-cyan font-bold tracking-widest uppercase">
                    FEATURED PROJECT // 0{project.id}
                  </span>
                  <h4 className="font-display font-extrabold text-xl md:text-2xl text-cyber-white mt-1 group-hover/card:text-cyber-cyan transition-colors">
                    {project.title}
                  </h4>
                  <h5 className="font-display font-semibold text-xs text-cyber-gray/70 mt-0.5 tracking-wide italic">
                    {project.subtitle}
                  </h5>

                  {/* Description */}
                  <p className="text-cyber-gray/90 text-sm mt-4 leading-relaxed font-sans">
                    {project.desc}
                  </p>
                </div>

                <div className="mt-8">
                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="text-[10px] font-console bg-cyber-navy/40 border border-cyber-white/5 hover:border-cyber-cyan/35 px-2.5 py-1 rounded-full text-cyber-gray/80 hover:text-cyber-white transition-all duration-300 shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="flex gap-4 border-t border-cyber-white/5 pt-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${project.live ? 'flex-1' : 'w-full'} py-2.5 rounded-lg border border-cyber-white/10 glass-panel flex items-center justify-center gap-2 text-xs font-display font-bold text-cyber-white hover:border-cyber-cyan/40 hover:text-cyber-cyan hover:shadow-[0_0_15px_rgba(0,245,255,0.05)] transition-all duration-300`}
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>CODEBASE</span>
                    </a>
                    
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-cyber-cyan to-cyber-blue text-cyber-bg flex items-center justify-center gap-2 text-xs font-display font-bold hover:shadow-[0_0_15px_rgba(0,245,255,0.3)] transition-all duration-300"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>LIVE DEMO</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Upcoming Projects Header */}
        <h4 className="text-left font-display font-bold text-lg text-cyber-cyan mb-6 uppercase tracking-wider">&gt; Upcoming Modules</h4>

        {/* Upcoming Placeholders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {upcomingProjects.map((up, uIdx) => (
            <motion.div
              key={uIdx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: uIdx * 0.1 }}
              className="glass-card p-6 rounded-xl border-dashed border-cyber-white/10 hover:border-cyber-purple/40 flex flex-col justify-between group/upcoming transition-all duration-300 relative overflow-hidden"
            >
              {/* Glowing background animation */}
              <div className="absolute top-0 right-0 w-[120px] h-[120px] rounded-full bg-cyber-purple/5 blur-[40px] pointer-events-none group-hover/upcoming:bg-cyber-purple/10 transition-all duration-300"></div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <h5 className="font-display font-extrabold text-base text-cyber-white group-hover/upcoming:text-cyber-purple transition-colors">
                    {up.title}
                  </h5>
                  <span className="text-[9px] font-console bg-cyber-purple/15 border border-cyber-purple/35 text-cyber-purple px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Lock className="w-2.5 h-2.5" />
                    {up.tag}
                  </span>
                </div>
                <p className="text-xs text-cyber-gray leading-relaxed font-sans">{up.desc}</p>
              </div>

              <div className="mt-4 border-t border-cyber-white/5 pt-3 flex justify-between items-center text-[9px] font-console text-cyber-gray/40">
                <span>status: scheduled</span>
                <span>rel_version: v0.1.0-alpha</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
