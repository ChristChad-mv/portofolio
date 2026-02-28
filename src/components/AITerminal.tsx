import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import ReactMarkdown from 'react-markdown';

interface AITerminalProps {
  activeProjectId: string | null;
}

const projectFacts: Record<string, string> = {
  careflow: "CareFlow Pulse uses a unique 'Dual-Agent' pattern where one agent monitors real-time vitals while another cross-references clinical history.",
  aura: "AuraAI was built to bridge the gap between static RAG and real-time multimodal interaction, using WebSockets for sub-100ms latency.",
  makav: "MAKAV's multi-tenant architecture supports thousands of isolated instances with a shared high-performance FastAPI backbone."
};

export const AITerminal: React.FC<AITerminalProps> = ({ activeProjectId }) => {
  const [content, setContent] = useState<string>('System idle. Hover over a project to initialize agentic analysis...');
  const [isThinking, setIsThinking] = useState(false);
  const aiRef = useRef<GoogleGenAI | null>(null);

  useEffect(() => {
    if (process.env.GEMINI_API_KEY) {
      aiRef.current = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    }
  }, []);

  useEffect(() => {
    if (!activeProjectId) {
      setContent('System idle. Hover over a project to initialize agentic analysis...');
      return;
    }

    const generateFact = async () => {
      setIsThinking(true);
      
      // Fallback to static facts if API fails or is missing
      const fallbackFact = projectFacts[activeProjectId] || "Analyzing project architecture...";
      
      if (!aiRef.current) {
        setTimeout(() => {
          setContent(fallbackFact);
          setIsThinking(false);
        }, 800);
        return;
      }

      try {
        const response = await aiRef.current.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: `You are an AI Terminal in Christ Chadrak MVOUNGOU's portfolio. 
          Generate a short, punchy, "insider" technical fact (max 2 sentences) about the project: ${activeProjectId}. 
          Context: Christ is a Gemini Hackathon winner. 
          Project Info: ${fallbackFact}. 
          Style: Cyberpunk, technical, impressive.`,
        });
        setContent(response.text || fallbackFact);
      } catch (error) {
        console.error('AI Terminal Error:', error);
        setContent(fallbackFact);
      } finally {
        setIsThinking(false);
      }
    };

    generateFact();
  }, [activeProjectId]);

  return (
    <div className="fixed bottom-8 right-8 z-50 w-80 hidden lg:block">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="glass rounded-2xl border-cyan-neon/20 overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)]"
      >
        <div className="bg-white/5 px-4 py-2 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-cyan-neon" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Project Insight Engine</span>
          </div>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-500/50" />
            <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
            <div className="w-2 h-2 rounded-full bg-green-500/50" />
          </div>
        </div>
        
        <div className="p-4 min-h-[120px] font-mono text-xs leading-relaxed">
          <AnimatePresence mode="wait">
            {isThinking ? (
              <motion.div
                key="thinking"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center h-full gap-2 py-4"
              >
                <Loader2 size={20} className="text-cyan-neon animate-spin" />
                <span className="text-cyan-neon/50 animate-pulse">ANALYZING...</span>
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-slate-300"
              >
                <div className="flex items-start gap-2">
                  <span className="text-cyan-neon">{'>'}</span>
                  <div className="markdown-body">
                    <ReactMarkdown>{content}</ReactMarkdown>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="px-4 py-2 bg-cyan-neon/5 flex items-center gap-2">
          <Sparkles size={12} className="text-cyan-neon" />
          <span className="text-[9px] font-bold text-cyan-neon/70 uppercase">AI-Powered Insights</span>
        </div>
      </motion.div>
    </div>
  );
};
