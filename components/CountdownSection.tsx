'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../wedding-config';

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const weddingDate = new Date(weddingConfig.wedding.date);
    const timer = setInterval(() => {
      const now = new Date();
      const difference = weddingDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeCard = ({ value, label }: { value: number; label: string }) => (
    <motion.div
      className="relative backdrop-blur-md rounded-2xl p-6 md:p-8 border"
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderColor: weddingConfig.colors.gold,
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      }}
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <div className="text-4xl md:text-6xl lg:text-7xl font-serif tabular-nums" style={{ color: weddingConfig.colors.gold }}>
        {value}
      </div>
      <div className="mt-2 text-xs md:text-sm tracking-[0.25em] uppercase" style={{ color: weddingConfig.colors.foreground, opacity: 0.7 }}>
        {label}
      </div>
    </motion.div>
  );

  return (
    <section className="py-20 md:py-32 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10" style={{ backgroundColor: weddingConfig.colors.gold, filter: 'blur(150px)' }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-4" style={{ color: weddingConfig.colors.foreground }}>
            Countdown
          </h2>
          <p className="text-sm md:text-base tracking-[0.2em] uppercase" style={{ color: weddingConfig.colors.foreground, opacity: 0.6 }}>
            Until {weddingConfig.wedding.displayDate}
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <TimeCard value={timeLeft.days} label="Days" />
          <TimeCard value={timeLeft.hours} label="Hours" />
          <TimeCard value={timeLeft.minutes} label="Minutes" />
          <TimeCard value={timeLeft.seconds} label="Seconds" />
        </motion.div>
      </div>
    </section>
  );
}
