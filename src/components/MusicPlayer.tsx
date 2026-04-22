import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Music2,
  Heart,
  Repeat,
  Shuffle
} from 'lucide-react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'AI Cyber-Synth',
    url: '#',
    duration: 184,
    thumbnail: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=200&h=200',
  },
  {
    id: '2',
    title: 'Digital Horizon',
    artist: 'Gemini Beats',
    url: '#',
    duration: 215,
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200&h=200',
  },
  {
    id: '3',
    title: 'Circuit Breaker',
    artist: 'Neural Rhythm',
    url: '#',
    duration: 165,
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=200&h=200',
  }
];

export const MusicPlayer: React.FC = () => {
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [isLiked, setIsLiked] = useState(false);
    
    const currentTrack = DUMMY_TRACKS[currentTrackIndex];

    // Simulate playback
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isPlaying) {
            interval = setInterval(() => {
                setCurrentTime((prev) => {
                    if (prev >= currentTrack.duration) {
                        handleSkipForward();
                        return 0;
                    }
                    return prev + 1;
                });
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isPlaying, currentTrack]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleSkipForward = () => {
        setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
        setCurrentTime(0);
    };

    const handleSkipBackward = () => {
        setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
        setCurrentTime(0);
    };

    return (
        <div className="w-full max-w-md glass-panel rounded-3xl border-neon-magenta/20 border shadow-2xl p-6 flex flex-col gap-6 relative overflow-hidden">
            {/* Ambient background glow */}
            <div className="absolute bottom-0 right-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute bottom-[-50%] right-[-50%] w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,rgba(255,0,255,0.05)_0%,transparent_70%)]" />
            </div>

            <div className="flex items-center gap-4 z-10">
                <div className="relative group">
                    <div className="absolute inset-0 bg-neon-magenta/40 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                    <img 
                        src={currentTrack.thumbnail} 
                        alt={currentTrack.title} 
                        className={`w-16 h-16 rounded-2xl object-cover border border-white/10 relative z-10 transition-transform duration-500 ${isPlaying ? 'scale-105 shadow-[0_0_20px_#ff00ff]' : ''}`}
                    />
                    {isPlaying && (
                        <div className="absolute -bottom-1 -right-1 z-20 bg-neon-magenta p-1 rounded-full animate-pulse">
                            <Music2 size={10} className="text-black" />
                        </div>
                    )}
                </div>
                
                <div className="flex flex-col flex-1 min-w-0">
                    <h3 className="text-xl font-display font-bold text-white truncate leading-tight">{currentTrack.title}</h3>
                    <p className="text-zinc-500 font-mono text-xs uppercase tracking-tighter truncate">{currentTrack.artist}</p>
                </div>

                <motion.button 
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsLiked(!isLiked)}
                    className={`p-2 rounded-full transition-colors ${isLiked ? 'text-neon-magenta' : 'text-zinc-600 hover:text-zinc-400'}`}
                >
                    <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
                </motion.button>
            </div>

            <div className="flex flex-col gap-2 z-10">
                <div className="h-1.5 w-full bg-zinc-800 rounded-full relative group cursor-pointer">
                    <div 
                        className="absolute inset-0 h-full bg-neon-magenta rounded-full shadow-[0_0_10px_#ff00ff] relative z-10"
                        style={{ width: `${(currentTime / currentTrack.duration) * 100}%` }}
                    >
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg scale-0 group-hover:scale-100 transition-transform" />
                    </div>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 uppercase tracking-widest px-1">
                    <span>{formatTime(currentTime)}</span>
                    <span className="flex items-center gap-1">
                        <span className="w-1 h-1 bg-neon-magenta rounded-full animate-pulse" />
                        LIVE STREAMING
                    </span>
                    <span>{formatTime(currentTrack.duration)}</span>
                </div>
            </div>

            <div className="flex items-center justify-between gap-4 z-10">
                <div className="flex items-center gap-4">
                    <button className="text-zinc-600 hover:text-white transition-colors"><Shuffle size={16} /></button>
                    <button className="text-zinc-600 hover:text-white transition-colors"><Repeat size={16} /></button>
                </div>

                <div className="flex items-center gap-6 bg-white/5 p-2 rounded-full backdrop-blur-md border border-white/5">
                    <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleSkipBackward}
                        className="p-2 text-white hover:text-neon-magenta transition-colors"
                    >
                        <SkipBack size={20} />
                    </motion.button>
                    
                    <motion.button 
                        whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(255,0,255,0.4)' }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:bg-neon-magenta hover:text-white transition-all shadow-lg"
                    >
                        {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                    </motion.button>

                    <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleSkipForward}
                        className="p-2 text-white hover:text-neon-magenta transition-colors"
                    >
                        <SkipForward size={20} />
                    </motion.button>
                </div>

                <div className="flex items-center gap-2 group">
                    <Volume2 size={16} className="text-zinc-600 group-hover:text-white transition-colors" />
                    <div className="w-16 h-1 bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full bg-zinc-400 w-2/3" />
                    </div>
                </div>
            </div>

            {/* Simulated Visualizer */}
            <div className="flex items-end justify-between h-8 gap-0.5 z-10 px-4 opacity-50">
                {Array.from({ length: 40 }).map((_, i) => (
                    <motion.div
                        key={i}
                        animate={{ 
                            height: isPlaying ? [
                                `${Math.random() * 100}%`, 
                                `${Math.random() * 100}%`
                            ] : '2px' 
                        }}
                        transition={{ 
                            repeat: Infinity, 
                            duration: 0.5 + Math.random() * 0.5,
                            ease: "easeInOut"
                        }}
                        className="flex-1 bg-neon-magenta rounded-t-sm"
                    />
                ))}
            </div>
        </div>
    );
};
