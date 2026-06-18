'use client';

import { motion } from 'framer-motion';
import { weddingConfig } from '../wedding-config';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/50" />
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-30"
          style={{ backgroundColor: weddingConfig.colors.gold, filter: 'blur(100px)' }}
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-80 h-80 rounded-full opacity-30"
          style={{ backgroundColor: weddingConfig.colors.secondary, filter: 'blur(120px)' }}
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        {/* Kicker */}
        <motion.p
          className="text-xs md:text-sm font-semibold tracking-[0.35em] uppercase mb-6"
          style={{ color: weddingConfig.colors.foreground }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          We're Getting Married
        </motion.p>

        {/* Names */}
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-serif leading-tight mb-4"
          style={{ color: weddingConfig.colors.foreground }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <span className="block">{weddingConfig.couple.partner1.name}</span>
          <span className="text-3xl md:text-4xl lg:text-5xl opacity-60 my-2 inline-block">&</span>
          <span className="block">{weddingConfig.couple.partner2.name}</span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          className="flex items-center justify-center gap-4 my-6"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <span className="w-16 md:w-24 h-px" style={{ backgroundColor: weddingConfig.colors.gold }} />
          <span className="text-2xl" style={{ color: weddingConfig.colors.gold }}>✦</span>
          <span className="w-16 md:w-24 h-px" style={{ backgroundColor: weddingConfig.colors.gold }} />
        </motion.div>

        {/* Date */}
        <motion.p
          className="text-lg md:text-2xl lg:text-3xl tracking-[0.18em] uppercase font-medium"
          style={{ color: weddingConfig.colors.foreground }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          {weddingConfig.wedding.displayDate}
        </motion.p>

        {/* Subtitle */}
        <motion.p
          className="mt-4 text-sm md:text-base opacity-70 max-w-xl mx-auto leading-relaxed"
          style={{ color: weddingConfig.colors.foreground }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          {weddingConfig.story.english}
        </motion.p>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-[0.2em] uppercase" style={{ color: weddingConfig.colors.foreground, opacity: 0.6 }}>
            Scroll down
          </span>
          <ChevronDown className="w-6 h-6" style={{ color: weddingConfig.colors.gold }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
