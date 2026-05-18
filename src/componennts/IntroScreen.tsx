import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface IntroScreenProps {
  onEnter: () => void;
  isReady: boolean;
}

export function IntroScreen({ onEnter, isReady }: IntroScreenProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-900/20 via-black to-black" />
      
      {/* Floating particles background for intro */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 4 + 1 + 'px',
              height: Math.random() * 4 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 5 + 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <motion.div 
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <motion.h1 
          className="text-2xl md:text-4xl font-serif text-white/90 leading-relaxed font-light tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 2 }}
        >
          &ldquo;Every song becomes more beautiful<br className="hidden md:block" /> when it reminds me of you, <span className="text-pink-300 font-medium">Kona Habiba</span>.&rdquo;
        </motion.h1>

        <motion.button
          className={cn(
            "mt-16 px-8 py-3 rounded-full border border-pink-500/30 text-pink-200/80 hover:text-white hover:border-pink-400/60 transition-all duration-500 tracking-widest text-sm uppercase backdrop-blur-md",
            isReady ? "hover:bg-pink-500/10 cursor-pointer" : "opacity-50 cursor-wait"
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 2 }}
          onClick={() => { if (isReady) onEnter(); }}
        >
          {isReady ? "Listen with me" : "Loading music..."}
        </motion.button>
      </motion.div>
    </div>
  );
}
