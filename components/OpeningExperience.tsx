'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingConfig } from '../wedding-config';
import { Sparkles } from 'lucide-react';

export default function OpeningExperience({ onOpen }: { onOpen: () => void }) {
  const [showMonogram, setShowMonogram] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    // Generate particles
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);

    // Animation sequence
    const monogramTimer = setTimeout(() => setShowMonogram(true), 500);
    const buttonTimer = setTimeout(() => setShowButton(true), 1500);

    return () => {
      clearTimeout(monogramTimer);
      clearTimeout(buttonTimer);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden" style={{ backgroundColor: weddingConfig.colors.background }}>
      {/* Particles */}
      {weddingConfig.opening.showParticles && particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 rounded-full"
          style={{
            backgroundColor: weddingConfig.colors.gold,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
          transition={{
            duration: 3,
            delay: particle.delay,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        />
      ))}

      {/* Monogram */}
      <AnimatePresence>
        {showMonogram && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.2, rotate: 10 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="text-center">
              <motion.div
                className="text-6xl md:text-8xl font-serif tracking-wider"
                style={{ color: weddingConfig.colors.gold }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                {weddingConfig.theme.monogram}
              </motion.div>
              <motion.div
                className="mt-4 text-sm md:text-base tracking-[0.3em] uppercase"
                style={{ color: weddingConfig.colors.foreground }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                Wedding Invitation
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Open Button */}
      <AnimatePresence>
        {showButton && (
          <motion.button
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            onClick={onOpen}
            className="relative z-10 px-8 py-4 rounded-full border-2 overflow-hidden group"
            style={{
              borderColor: weddingConfig.colors.gold,
              backgroundColor: 'transparent',
            }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ backgroundColor: weddingConfig.colors.gold }}
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10 flex items-center gap-2 text-sm md:text-base tracking-[0.2em] uppercase font-medium group-hover:text-white transition-colors" style={{ color: weddingConfig.colors.foreground }}>
              <Sparkles className="w-4 h-4" />
              Open Invitation
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full opacity-20" style={{ backgroundColor: weddingConfig.colors.gold, filter: 'blur(60px)' }} />
        <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full opacity-20" style={{ backgroundColor: weddingConfig.colors.gold, filter: 'blur(80px)' }} />
      </div>
    </div>
  );
}
