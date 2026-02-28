import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Brain, Zap, Layers } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  role: string;
  description: string;
  highlights: string[];
  tags: string[];
  gradient: string;
  demoUrl?: string;
  githubUrl?: string;
}

const projects: Project[] = [
  {
    id: 'careflow',
    title: 'CareFlow Pulse',
    role: 'Founder',
    description: 'Autonomous AI for hospital readmission reduction. Implements a sophisticated clinical pipeline for patient monitoring.',
    highlights: ['Gemini 3 Integration', 'A2A Dual-Agent Pattern', 'Multimodal clinical pipeline'],
    tags: ['AI Agents', 'Healthcare', 'Python', 'Gemini'],
    gradient: 'from-cyan-500/20 to-blue-500/20',
    demoUrl: 'https://www.youtube.com/watch?v=G82x8MUBPAg',
    githubUrl: 'https://github.com/ChristChad-mv'
  },
  {
    id: 'aura',
    title: 'AuraAI',
    role: 'Founder',
    description: 'Personal multimodal assistant with deep ecosystem integration. Handles complex tasks across multiple platforms.',
    highlights: ['RAG Architecture', 'WebSockets', 'Google Workspace Integration'],
    tags: ['RAG', 'TypeScript', 'LLMs', 'WebSockets'],
    gradient: 'from-purple-500/20 to-pink-500/20',
    githubUrl: 'https://github.com/ChristChad-mv'
  },
  {
    id: 'makav',
    title: 'MAKAV Digital Service',
    role: 'Intern - Full-Stack Architect',
    description: 'Full-stack multi-tenant architecture designed for high scalability. Developed during a professional internship.',
    highlights: ['Multi-tenant Architecture', 'FastAPI Backend', 'React Frontend'],
    tags: ['FastAPI', 'React', 'PostgreSQL', 'Docker'],
    gradient: 'from-emerald-500/20 to-cyan-500/20'
  }
];

export const ProjectGallery: React.FC<{ onHover: (id: string | null) => void }> = ({ onHover }) => {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 rounded-2xl bg-cyan-neon/10 flex items-center justify-center text-cyan-neon">
            <Layers size={24} />
          </div>
          <div>
            <h2 className="text-3xl font-black">Featured Projects</h2>
            <p className="text-slate-500">A collection of my recent software engineering work</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onMouseEnter={() => onHover(project.id)}
              onMouseLeave={() => onHover(null)}
              className={`group relative glass rounded-[2.5rem] p-8 border-white/5 hover:border-cyan-neon/30 transition-all duration-500 overflow-hidden`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-400">
                    {project.role}
                  </div>
                  <div className="flex gap-2">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer">
                        <Github size={18} className="text-slate-500 hover:text-white cursor-pointer transition-colors" />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noreferrer">
                        <ExternalLink size={18} className="text-slate-500 hover:text-white cursor-pointer transition-colors" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-2xl font-black mb-3 group-hover:text-cyan-neon transition-colors">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="space-y-3 mb-8">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <Zap size={12} className="text-cyan-neon" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-lg bg-white/5 text-[10px] font-bold text-slate-500">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
