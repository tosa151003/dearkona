/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { IntroScreen } from './components/IntroScreen';
import { ParticleBackground } from './components/ParticleBackground';
import { Player } from './components/Player';
import { Lyrics } from './components/Lyrics';
import { LoveLetter } from './components/LoveLetter';
import { Ending } from './components/Ending';
import { motion, AnimatePresence } from 'motion/react';
import songUrl from './components/song.mp3';

export default function App() {
  const [entered, setEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isReady, setIsReady] = useState(true); // Default true so user can enter even if music is missing
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleEnter = () => {
    setEntered(true);
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.error("Audio playback failed, user may need to interact explicitly:", err);
      });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-pink-500/30 font-sans overflow-x-hidden">
      {/* Native HTML Audio Element. Replace src with your uploaded file path */}
      <audio 
        ref={audioRef}
        src={songUrl} 
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration);
          setIsReady(true);
        }}
        onEnded={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.div key="intro" exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 1.5 }}>
            <IntroScreen onEnter={handleEnter} isReady={isReady} />
          </motion.div>
        ) : (
          <motion.div 
            key="main" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 2, delay: 0.5 }}
            className="relative"
          >
            <ParticleBackground />
            
            <main className="relative z-10 flex flex-col items-center justify-start min-h-screen pt-20 pb-32">
              <div className="w-full flex justify-center mb-16">
                <Player 
                  isPlaying={isPlaying}
                  setIsPlaying={setIsPlaying}
                  currentTime={currentTime}
                  duration={duration}
                  playerRef={audioRef}
                />
              </div>

              <div className="w-full">
                <Lyrics currentTime={currentTime} />
              </div>

              <div className="w-full mt-24">
                <LoveLetter />
              </div>

              <div className="w-full">
                <Ending />
              </div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
