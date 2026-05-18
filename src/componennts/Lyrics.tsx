import { motion } from 'motion/react';
import { useEffect, useState, useRef } from 'react';
import { cn } from '../../lib/utils';

interface Lyric {
  time: number;
  text: string;
  isSpecial?: boolean;
}

// Approximate timings for "A Thousand Miles" + custom lines for Kona Habiba
const lyrics: Lyric[] = [
  { time: 0, text: "..." },
  { time: 10, text: "Making my way downtown" },
  { time: 12, text: "Walking fast, faces pass" },
  { time: 15, text: "And I'm home bound" },
  { time: 20, text: "Staring blankly ahead" },
  { time: 22, text: "Just making my way" },
  { time: 24, text: "Making a way through the crowd" },
  { time: 30, text: "And I need you..." },
  { time: 34, text: "And I miss you..." },
  { time: 39, text: "And now I wonder..." },
  { time: 43, text: "If I could fall into the sky" },
  { time: 48, text: "Do you think time would pass me by?" },
  { time: 53, text: "'Cause you know I'd walk a thousand miles" },
  { time: 59, text: "If I could just see you... tonight" },
  { time: 70, text: "You are the melody my heart searches for" },
  { time: 75, text: "In every crowd, in every song" },
  { time: 80, text: "Especially this one, Kona Habiba...", isSpecial: true },
  { time: 86, text: "It's always been you" },
  { time: 92, text: "I'd walk a million miles just to see you smile" },
  { time: 100, text: "Let this music be our bridge today..." },
  // Keep the last line for the rest of the song, or just let it fade
  { time: 110, text: "🎶" }
];

interface LyricsProps {
  currentTime: number;
}

export function Lyrics({ currentTime }: LyricsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Find the correct lyric based on current time
    let newIndex = 0;
    for (let i = 0; i < lyrics.length; i++) {
      if (currentTime >= lyrics[i].time) {
        newIndex = i;
      } else {
        break;
      }
    }
    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    }
  }, [currentTime, activeIndex]);

  useEffect(() => {
    // Auto-scroll
    if (containerRef.current) {
      const activeEl = containerRef.current.querySelector('.active-lyric');
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [activeIndex]);

  return (
    <div 
      className="relative w-full max-w-lg h-80 overflow-hidden flex flex-col pt-32 pb-32"
      ref={containerRef}
    >
      {/* Fade masks for top and bottom */}
      <div className="absolute top-0 left-0 w-full h-16 bg-gradient-to-b from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none" />

      <div className="flex flex-col gap-6 items-center text-center px-4 transition-transform duration-1000">
        {lyrics.map((lyric, index) => {
          const isActive = index === activeIndex;
          const isPast = index < activeIndex;
          
          return (
            <motion.div
              key={index}
              className={cn(
                "transition-all duration-700 ease-in-out w-full",
                isActive ? "active-lyric opacity-100 scale-100 drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]" : 
                isPast ? "opacity-30 scale-95 -translate-y-4" : "opacity-20 scale-90 translate-y-4"
              )}
              initial={false}
              animate={{
                opacity: isActive ? 1 : isPast ? 0.3 : 0.1,
                scale: isActive ? 1.05 : 0.95,
                color: isActive ? (lyric.isSpecial ? '#fbcfe8' : '#ffffff') : '#9ca3af'
              }}
            >
              {isActive && lyric.isSpecial ? (
                <TypewriterText text={lyric.text} />
              ) : (
                <p className={cn(
                  "text-lg md:text-2xl font-serif tracking-wide",
                  lyric.isSpecial ? "font-medium" : "font-light"
                )}>
                  {lyric.text}
                </p>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function TypewriterText({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    setDisplayedText("");
    const interval = setInterval(() => {
      setDisplayedText((prev) => text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <p className="text-xl md:text-3xl font-serif text-pink-300 tracking-wider">
      {displayedText}
      <motion.span 
        animate={{ opacity: [1, 0] }} 
        transition={{ repeat: Infinity, duration: 0.8 }}
      >
        |
      </motion.span>
    </p>
  );
}
