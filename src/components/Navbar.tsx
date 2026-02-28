import React from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Terminal } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center glass rounded-2xl px-6 py-3">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <span className="font-bold tracking-tighter text-xl">
            CHRIST <span className="text-cyan-neon">CHADRAK</span>
          </span>
        </motion.div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <a href="#projects" className="hover:text-cyan-neon transition-colors">Projects</a>
            <a href="#skills" className="hover:text-cyan-neon transition-colors">Skills</a>
            <a href="#journey" className="hover:text-cyan-neon transition-colors">Experience</a>
          </div>
          
          <div className="flex items-center gap-4">
            <a href="https://github.com/ChristChad-mv" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/mvoungouchad18/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="bg-white/5 text-white px-4 py-2 rounded-xl border border-white/10 hover:bg-white/10 transition-all text-sm font-bold">
              CV
            </a>
            <a href="mailto:ccmvoungou@gmail.com" className="bg-cyan-neon/10 text-cyan-neon px-4 py-2 rounded-xl border border-cyan-neon/20 hover:bg-cyan-neon/20 transition-all text-sm font-bold">
              Connect
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
