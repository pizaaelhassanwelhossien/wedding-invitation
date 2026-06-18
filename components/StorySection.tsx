'use client';

import { motion } from 'framer-motion';
import { weddingConfig } from '../wedding-config';
import { Heart } from 'lucide-react';

export default function StorySection() {
  return (
    <section className="py-20 md:py-32 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-4" style={{ color: weddingConfig.colors.foreground }}>
            Our Story
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <span className="w-16 md:w-24 h-px" style={{ backgroundColor: weddingConfig.colors.gold }} />
            <Heart className="w-6 h-6" style={{ color: weddingConfig.colors.gold }} />
            <span className="w-16 md:w-24 h-px" style={{ backgroundColor: weddingConfig.colors.gold }} />
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-12">
          {weddingConfig.story.timeline.map((event, index) => (
            <motion.div
              key={index}
              className="relative pl-8 md:pl-12"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              {/* Timeline line */}
              <div className="absolute left-0 top-0 bottom-0 w-px" style={{ backgroundColor: weddingConfig.colors.gold, opacity: 0.3 }} />
              
              {/* Timeline dot */}
              <div
                className="absolute left-0 top-0 w-4 h-4 rounded-full transform -translate-x-1/2"
                style={{ backgroundColor: weddingConfig.colors.gold }}
              />

              {/* Content */}
              <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border" style={{ borderColor: weddingConfig.colors.secondary }}>
                <div className="text-sm tracking-[0.2em] uppercase mb-2" style={{ color: weddingConfig.colors.gold }}>
                  {event.year}
                </div>
                <h3 className="text-2xl md:text-3xl font-serif mb-3" style={{ color: weddingConfig.colors.foreground }}>
                  {event.title}
                </h3>
                <p className="text-base leading-relaxed opacity-80" style={{ color: weddingConfig.colors.foreground }}>
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Welcome Message */}
        <motion.div
          className="mt-16 text-center bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-md rounded-3xl p-8 md:p-12 border"
          style={{ borderColor: weddingConfig.colors.gold }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="text-2xl md:text-3xl font-serif mb-4" style={{ color: weddingConfig.colors.foreground }}>
            Welcome!
          </h3>
          <p className="text-base md:text-lg leading-relaxed opacity-80 max-w-2xl mx-auto" style={{ color: weddingConfig.colors.foreground }}>
            {weddingConfig.story.english}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
