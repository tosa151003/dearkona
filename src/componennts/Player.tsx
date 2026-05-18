import { motion } from 'motion/react';
import { Play, Pause, Heart } from 'lucide-react';
import { cn } from '../../lib/utils';
import { RefObject } from 'react';

interface PlayerProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  currentTime: number;
  duration: number;
  playerRef: RefObject<HTMLAudioElement>;
}

export function Player({ isPlaying, setIsPlaying, currentTime, duration, playerRef }: PlayerProps) {
  const togglePlay = () => {
    if (playerRef.current) {
      if (isPlaying) {
        playerRef.current.pause();
        setIsPlaying(false);
      } else {
        playerRef.current.play().catch(console.error);
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center p-8 backdrop-blur-md bg-white/5 rounded-3xl border border-white/10 shadow-2xl overflow-hidden shrink-0 w-full max-w-sm">
      {/* Rotating Album Art */}
      <div className="relative mb-8">
        <motion.div
          className={cn(
            "w-48 h-48 rounded-full border-4 border-white/10 overflow-hidden shadow-[0_0_40px_rgba(255,192,203,0.2)]"
          )}
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          <img 
            src={`https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&q=80&w=400`} 
            alt="Album Art" 
            className="w-full h-full object-cover opacity-80"
          />
        </motion.div>
        <div className="absolute inset-0 rounded-full border border-pink-500/20 mix-blend-overlay" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-black/80 rounded-full border border-white/20" />
      </div>

      {/* Track Info */}
      <div className="text-center mb-6">
        <h3 className="text-xl font-serif text-white/90">A Thousand Miles</h3>
        <p className="text-sm text-pink-200/70 mt-1">Vanessa Carlton</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-white/10 rounded-full mb-6 overflow-hidden">
        <motion.div 
          className="h-full bg-pink-400/80 rounded-full"
          style={{ width: `${(duration > 0 ? (currentTime / duration) : 0) * 100}%` }}
          transition={{ ease: "linear", duration: 0.5 }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6">
        <button className="text-white/40 hover:text-white/80 transition-colors">
          <Heart className="w-5 h-5" />
        </button>
        <button 
          onClick={togglePlay}
          className="w-14 h-14 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 border border-white/10 hover:border-pink-500/50 hover:shadow-[0_0_20px_rgba(255,192,203,0.3)] transition-all"
        >
          {isPlaying ? <Pause className="w-6 h-6 text-white" fill="white" /> : <Play className="w-6 h-6 text-white" fill="white" className="ml-1" />}
        </button>
        <div className="flex items-center justify-center gap-1 h-5 w-5">
          {/* Sound Bars */}
          {[1, 2, 3].map((bar) => (
            <motion.div
              key={bar}
              className="w-1 bg-white/40 rounded-full"
              animate={isPlaying ? { height: ['20%', '100%', '40%', '80%', '20%'] } : { height: '20%' }}
              transition={{ duration: 1, repeat: Infinity, delay: bar * 0.2, ease: "easeInOut" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
