import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Achievements from './components/Achievements';
import Goals from './components/Goals';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-cyber-bg text-cyber-white selection:bg-cyber-cyan selection:text-cyber-bg transition-colors duration-300">
        
        {/* Navigation */}
        <NavBar />

        {/* Home / Hero */}
        <Hero />

        {/* About Dossier */}
        <About />

        {/* Skills Capabilities */}
        <Skills />

        {/* Projects Completed */}
        <Projects />

        {/* Timeline Chronicles */}
        <Timeline />

        {/* Achievements Spotlights */}
        <Achievements />



        {/* Goals Objective */}
        <Goals />

        {/* Contact Gateway */}
        <Contact />

        {/* Footer */}
        <Footer />
        
      </div>
    </ThemeProvider>
  );
}

export default App;
