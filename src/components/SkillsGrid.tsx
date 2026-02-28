import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Code, Cloud, Database, Globe, Shield } from 'lucide-react';

const skillCategories = [
  {
    title: 'AI / Machine Learning',
    icon: <Cpu className="text-cyan-neon" />,
    skills: ['LLMs (Gemini, GPT)', 'AI Agents (ADK, LangGraph)', 'RAG Architecture', 'MCP / A2A Protocols', 'Vector Databases'],
    color: 'border-cyan-neon/20'
  },
  {
    title: 'Languages',
    icon: <Code className="text-purple-neon" />,
    skills: ['Python', 'TypeScript', 'Rust', 'Java', 'C++'],
    color: 'border-purple-neon/20'
  },
  {
    title: 'Cloud & Infrastructure',
    icon: <Cloud className="text-blue-400" />,
    skills: ['GCP', 'Docker', 'Supabase', 'SQL / NoSQL', 'CI/CD Pipelines'],
    color: 'border-blue-400/20'
  }
];

export const SkillsGrid: React.FC = () => {
  return (
    <section id="skills" className="py-20 px-6 bg-cobalt-light/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4">Tech Stack</h2>
          <p className="text-slate-500">Technologies and tools I use to build solutions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass p-8 rounded-[2rem] border ${category.color} hover:bg-white/10 transition-all duration-300`}
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold mb-6">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-sm font-medium text-slate-300 hover:border-white/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
