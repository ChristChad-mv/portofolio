import React from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, GraduationCap, Briefcase } from 'lucide-react';

const journey = [
  {
    year: '2024 - 2027',
    title: 'Computer Engineering',
    location: 'Polytech Tours, France',
    description: 'Specializing in Software Engineering, Systems Architecture, and Networks. Building a strong foundation in scalable infrastructure.',
    icon: <GraduationCap size={20} />,
    current: true
  },
  {
    year: '2026',
    title: 'Gemini 3 Global Hackathon',
    location: 'Global / Google',
    description: 'Ranked #1 out of 35,550+ participants. Developed CareFlow Pulse using Gemini 3 and A2A protocols.',
    icon: <Briefcase size={20} />,
    current: false
  },
  {
    year: '2022 - 2024',
    title: 'Computer Systems Engineering',
    location: 'Previous Background',
    description: 'Foundation in systems architecture, networking, and low-level programming.',
    icon: <Calendar size={20} />,
    current: false
  }
];

export const Timeline: React.FC = () => {
  return (
    <section id="journey" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-black mb-16 text-center">Experience & Education</h2>
        
        <div className="relative space-y-12">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-neon via-purple-neon to-transparent opacity-20" />
          
          {journey.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-20"
            >
              <div className={`absolute left-4 top-0 w-8 h-8 rounded-full flex items-center justify-center z-10 ${item.current ? 'bg-cyan-neon text-cobalt-dark shadow-[0_0_15px_rgba(0,242,255,0.5)]' : 'bg-cobalt-light text-slate-400 border border-white/10'}`}>
                {item.icon}
              </div>
              
              <div className="glass p-8 rounded-3xl border-white/5 hover:border-white/10 transition-all">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
                  <span className={`text-sm font-black tracking-widest uppercase ${item.current ? 'text-cyan-neon' : 'text-slate-500'}`}>
                    {item.year}
                  </span>
                  <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <MapPin size={14} />
                    <span>{item.location}</span>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
