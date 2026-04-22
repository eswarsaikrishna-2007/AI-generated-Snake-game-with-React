import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Activity, Cpu, Layers } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-white relative flex flex-col font-sans overflow-hidden">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-neon-cyan/5 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-neon-magenta/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Animated Grid lines */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: 'linear-gradient(var(--color-dark-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-dark-border) 1px, transparent 1px)',
            backgroundSize: '40px 40px' 
          }} 
        />
      </div>

      {/* Header / Sidebar-like Info */}
      <header className="z-10 px-8 py-6 flex justify-between items-center bg-black/40 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-neon-cyan/20 border border-neon-cyan rounded-lg flex items-center justify-center neon-border-cyan animate-pulse-cyan">
             <Cpu size={20} className="text-neon-cyan" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-display font-black uppercase tracking-tighter leading-none italic">Neon Rhythm</h1>
            <span className="text-[10px] font-mono text-neon-cyan tracking-[0.2em] font-medium">SYSTEM OPERATIONAL V2.4.0</span>
          </div>
        </div>

        <nav className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
            <Activity size={12} className="text-neon-lime" />
            <span className="text-[10px] font-mono text-zinc-400">LATENCY: 12ms</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
            <Layers size={12} className="text-neon-magenta" />
            <span className="text-[10px] font-mono text-zinc-400">FPS: 60.0</span>
          </div>
        </nav>
      </header>

      <main className="flex-1 z-10 flex flex-col lg:flex-row items-center justify-center gap-12 p-8 max-w-7xl mx-auto w-full">
        {/* Left Side: Game Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 flex justify-center"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Side: Music & Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="lg:w-96 flex flex-col gap-8"
        >
          <div className="flex flex-col gap-2">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-500 font-bold">Audio Interface</h2>
            <MusicPlayer />
          </div>

          <div className="flex flex-col gap-4 glass-panel p-6 rounded-3xl border-white/5">
            <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-neon-lime font-bold">Instructions</h3>
            <div className="space-y-3">
              {[
                { key: 'Arrows', desc: 'Navigate the Bio-Organism' },
                { key: 'Space', desc: 'Toggle Audio Playback' },
                { key: 'R', desc: 'Reboot Simulation' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="text-zinc-500 font-mono text-xs">{item.desc}</span>
                  <kbd className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-neon-cyan text-[10px] font-mono">{item.key}</kbd>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-4 group cursor-help">
            <div className="w-2 h-2 bg-neon-lime rounded-full animate-ping" />
            <p className="text-[10px] font-mono text-zinc-600 group-hover:text-zinc-400 transition-colors uppercase tracking-widest">
              Neural Network Synced • Ready to Play
            </p>
          </div>
        </motion.div>
      </main>

      <footer className="z-10 px-8 py-4 flex justify-between items-center text-[10px] font-mono text-zinc-600 border-t border-white/5">
        <span>© 2026 CYBER_CORE_SIMULATOR</span>
        <div className="flex gap-4">
          <span className="hover:text-neon-cyan cursor-pointer transition-colors">END_USER_LICENSE</span>
          <span className="hover:text-neon-cyan cursor-pointer transition-colors">SECURITY_PROTOCOL</span>
        </div>
      </footer>
    </div>
  );
}
