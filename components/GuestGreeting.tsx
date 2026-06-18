'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../wedding-config';

export default function GuestGreeting() {
  const [guestName, setGuestName] = useState<string | null>(null);

  useEffect(() => {
    // Read guest name from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const guest = urlParams.get('guest');
    if (guest) {
      setGuestName(guest);
    }
  }, []);

  if (!weddingConfig.guestGreeting.enabled || !guestName) return null;

  return (
    <motion.div
      className="bg-gradient-to-r from-white/80 to-white/60 backdrop-blur-md border-b"
      style={{ borderColor: weddingConfig.colors.gold }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-4xl mx-auto px-6 py-4 text-center">
        <p className="text-base md:text-lg" style={{ color: weddingConfig.colors.foreground }}>
          Dear <span className="font-semibold" style={{ color: weddingConfig.colors.gold }}>{guestName}</span>, {weddingConfig.guestGreeting.defaultMessage.replace('Dear Guest, ', '').replace('Dear Guest', '')}
        </p>
      </div>
    </motion.div>
  );
}
