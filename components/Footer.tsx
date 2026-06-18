'use client';

import { motion } from 'framer-motion';
import { weddingConfig } from '../wedding-config';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-16 text-center relative overflow-hidden" style={{ backgroundColor: weddingConfig.colors.foreground }}>
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 rounded-full opacity-10" style={{ backgroundColor: weddingConfig.colors.gold, filter: 'blur(150px)' }} />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <Heart className="w-12 h-12 mb-6 text-white/60" />
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-2">
            {weddingConfig.couple.partner1.name} & {weddingConfig.couple.partner2.name}
          </h2>
          
          <p className="text-sm md:text-base text-white/75 tracking-[0.18em] uppercase mb-8">
            {weddingConfig.wedding.displayDate}
          </p>

          <div className="flex items-center gap-4 mb-8">
            <span className="w-16 md:w-24 h-px bg-white/30" />
            <span className="text-white/60 text-sm">✦</span>
            <span className="w-16 md:w-24 h-px bg-white/30" />
          </div>

          <p className="text-white/65 text-sm md:text-base leading-relaxed">
            <span className="italic">Made with love</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
