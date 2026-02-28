import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Cpu, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-cyan-neon/20 text-cyan-neon text-sm font-bold mb-8"
        >
          <Sparkles size={16} />
          <span>Software Engineering Student @ Polytech Tours</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6"
        >
          Building <span className="text-gradient">Intelligent</span> <br />
          Software Solutions
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-10"
        >
          I'm Christ Chadrak MVOUNGOU, a Software Engineering student at Polytech Tours 
          specializing in <span className="text-white font-semibold">Systems, Architecture, and Networks</span>, with a deep passion for AI integration.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a href="#projects" className="px-8 py-4 bg-gradient-to-r from-cyan-neon to-purple-neon text-cobalt-dark font-black rounded-2xl hover:scale-105 transition-transform shadow-[0_0_30px_rgba(0,242,255,0.3)]">
            View My Work
          </a>
          <a href="https://www.linkedin.com/in/mvoungouchad18/" target="_blank" rel="noreferrer" className="px-8 py-4 glass border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all">
            LinkedIn
          </a>
        </motion.div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { label: 'Global Rank', value: '#1 / 35,550+' },
            { label: 'AI Agents Built', value: '12+' },
            { label: 'Hackathons Won', value: '3' },
            { label: 'Protocols Dev', value: 'A2A / MCP' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="glass p-6 rounded-3xl border-white/5"
            >
              <div className="text-2xl font-black text-white">{stat.value}</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest font-bold mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
