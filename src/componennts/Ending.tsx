import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Heart } from 'lucide-react';

export function Ending() {
  const [showDestiny, setShowDestiny] = useState(false);

  return (
    <>
      <section className="relative z-10 py-32 flex flex-col items-center justify-center text-center px-4 min-h-[50vh]">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 2 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <p className="text-xl md:text-3xl font-serif text-white/70 italic leading-relaxed">
            &ldquo;Maybe this webpage is simple... <br className="hidden md:block"/>
            <span className="text-pink-300/90 font-medium">but my feelings for you are not.</span>&rdquo;
          </p>
          
          <div className="mt-24">
            <motion.button
              onClick={() => setShowDestiny(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full bg-white/5 border border-pink-500/30 text-pink-200/80 hover:text-white hover:bg-pink-500/20 hover:border-pink-500/60 hover:shadow-[0_0_30px_rgba(255,192,203,0.4)] transition-all duration-300 tracking-widest text-sm uppercase backdrop-blur-md"
            >
              Click if you believe in destiny
            </motion.button>
          </div>
        </motion.div>
      </section>

      <AnimatePresence>
        {showDestiny && (
          <DestinyModal onClose={() => setShowDestiny(false)} />
        )}
      </AnimatePresence>
    </>
  );
}

function DestinyModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-xl bg-black/60"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-neutral-900/80 border border-pink-500/30 p-8 md:p-12 rounded-3xl max-w-md w-full text-center shadow-[0_0_50px_rgba(255,192,203,0.15)] overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-900/20 to-transparent pointer-events-none" />
        
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }} 
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="flex justify-center mb-6"
        >
          <Heart className="w-12 h-12 text-pink-500" fill="currentColor" />
        </motion.div>
        
        <h3 className="text-2xl font-serif text-white mb-4">It was always you</h3>
        <p className="text-neutral-300 font-light leading-relaxed mb-8">
          Out of all the people in the world, out of all the possible timelines and universes, I am so unspeakably glad that our paths crossed. You are my serendipity, Kona.
        </p>
        
        <button
          onClick={onClose}
          className="text-pink-300/80 hover:text-white transition-colors text-sm uppercase tracking-widest"
        >
          Close
        </button>
      </motion.div>
      
      {/* Background fireworks / stars for destiny popup */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex justify-center items-center">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-pink-300"
            style={{ width: Math.random() * 4 + 2 + 'px', height: Math.random() * 4 + 2 + 'px' }}
            initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{ 
              x: (Math.random() - 0.5) * window.innerWidth * 0.8, 
              y: (Math.random() - 0.5) * window.innerHeight * 0.8,
              opacity: 0,
              scale: Math.random() * 2 
            }}
            transition={{ duration: 2, ease: "easeOut" }}
          />
        ))}
      </div>
    </motion.div>
  );
}
