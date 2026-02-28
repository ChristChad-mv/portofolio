import React, { useState } from 'react';
import { BackgroundEffect } from './components/BackgroundEffect';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectGallery } from './components/ProjectGallery';
import { SkillsGrid } from './components/SkillsGrid';
import { Timeline } from './components/Timeline';
import { AITerminal } from './components/AITerminal';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

export default function App() {
  const [activeProject, setActiveProject] = useState<string | null>(null);

  return (
    <div className="min-h-screen font-sans selection:bg-cyan-neon/30 selection:text-white">
      <BackgroundEffect />
      <Navbar />
      
      <main>
        <Hero />
        
        <ProjectGallery onHover={setActiveProject} />
        
        <SkillsGrid />
        
        <Timeline />
        
        {/* Connect Section */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="glass rounded-[3rem] p-12 md:p-20 border-cyan-neon/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-neon/10 blur-[100px] -z-10" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-neon/10 blur-[100px] -z-10" />
              
              <div className="max-w-3xl">
                <h2 className="text-4xl md:text-6xl font-black mb-8">
                  Ready to build the <span className="text-gradient">next generation</span> of AI?
                </h2>
                <p className="text-xl text-slate-400 mb-12">
                  Currently open to collaborations on Agentic frameworks, Multimodal systems, and high-impact AI engineering.
                </p>
                
                <div className="flex flex-wrap gap-6">
                  <a 
                    href="mailto:ccmvoungou@gmail.com"
                    className="flex items-center gap-3 px-8 py-4 bg-white text-cobalt-dark font-black rounded-2xl hover:scale-105 transition-transform"
                  >
                    <Mail size={20} />
                    <span>Email Me</span>
                  </a>
                  <div className="flex items-center gap-4">
                    <a href="https://www.linkedin.com/in/mvoungouchad18/" target="_blank" rel="noreferrer" className="w-14 h-14 glass rounded-2xl flex items-center justify-center hover:border-cyan-neon/50 transition-all">
                      <Linkedin size={24} />
                    </a>
                    <a href="https://github.com/ChristChad-mv" target="_blank" rel="noreferrer" className="w-14 h-14 glass rounded-2xl flex items-center justify-center hover:border-purple-neon/50 transition-all">
                      <Github size={24} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm tracking-tighter">
              CHRIST <span className="text-cyan-neon">CHADRAK</span>
            </span>
          </div>
          
          <div className="text-slate-500 text-sm font-medium">
            © 2026 Christ Chadrak MVOUNGOU. Built with Gemini & React.
          </div>
          
          <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-slate-400">
            <a href="#" className="hover:text-cyan-neon transition-colors">Privacy</a>
            <a href="#" className="hover:text-cyan-neon transition-colors">Terms</a>
          </div>
        </div>
      </footer>

      <AITerminal activeProjectId={activeProject} />
    </div>
  );
}
