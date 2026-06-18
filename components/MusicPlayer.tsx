'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingConfig } from '../wedding-config';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = weddingConfig.music.volume;
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current && !audioError) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          setAudioError(true);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current && !audioError) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleAudioError = () => {
    setAudioError(true);
    setIsPlaying(false);
  };

  if (audioError) return null;

  return (
    <>
      <audio
        ref={audioRef}
        src={weddingConfig.theme.music}
        loop={weddingConfig.music.loop}
        onError={handleAudioError}
      />
      
      <motion.div
        className="fixed bottom-6 right-6 z-40"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <AnimatePresence>
          {showVolume && (
            <motion.div
              className="absolute bottom-full right-0 mb-2 bg-white/90 backdrop-blur-md rounded-full p-2 shadow-lg"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
            >
              <button
                onClick={toggleMute}
                className="p-2 rounded-full hover:bg-black/5 transition-colors"
              >
                {isMuted ? <VolumeX className="w-5 h-5" style={{ color: weddingConfig.colors.foreground }} /> : <Volume2 className="w-5 h-5" style={{ color: weddingConfig.colors.foreground }} />}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
          style={{ backgroundColor: weddingConfig.colors.gold }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={togglePlay}
          onDoubleClick={() => setShowVolume(!showVolume)}
        >
          <AnimatePresence mode="wait">
            {isPlaying ? (
              <motion.div
                key="pause"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Pause className="w-6 h-6 text-white" />
              </motion.div>
            ) : (
              <motion.div
                key="play"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Play className="w-6 h-6 text-white ml-1" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Sound waves animation when playing */}
        <AnimatePresence>
          {isPlaying && (
            <>
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full border-2"
                  style={{ borderColor: weddingConfig.colors.gold }}
                  initial={{ scale: 1, opacity: 0.8 }}
                  animate={{ scale: 1 + i * 0.3, opacity: 0 }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
