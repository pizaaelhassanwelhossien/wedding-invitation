'use client';

import { motion } from 'framer-motion';
import { weddingConfig } from '../wedding-config';
import { Navigation, MapPin } from 'lucide-react';

export default function LocationSection() {
  return (
    <section className="py-20 md:py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-4" style={{ color: weddingConfig.colors.foreground }}>
            The Venue
          </h2>
          <p className="text-lg md:text-xl font-serif" style={{ color: weddingConfig.colors.gold }}>
            {weddingConfig.venue.name}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Map */}
          <motion.div
            className="relative rounded-2xl overflow-hidden shadow-2xl border"
            style={{ borderColor: weddingConfig.colors.gold }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <iframe
              src={weddingConfig.venue.mapsEmbed}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Venue location map"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>

          {/* Location Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 md:p-8 border" style={{ borderColor: weddingConfig.colors.secondary }}>
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-full" style={{ backgroundColor: weddingConfig.colors.gold }}>
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-serif mb-2" style={{ color: weddingConfig.colors.foreground }}>
                    Address
                  </h3>
                  <p className="opacity-80" style={{ color: weddingConfig.colors.foreground }}>
                    {weddingConfig.venue.name}
                  </p>
                  <p className="opacity-80" style={{ color: weddingConfig.colors.foreground }}>
                    {weddingConfig.venue.city}, {weddingConfig.venue.country}
                  </p>
                </div>
              </div>
            </div>

            <motion.a
              href={weddingConfig.venue.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-full text-white font-medium tracking-wide transition-all hover:scale-105 shadow-lg"
              style={{ backgroundColor: weddingConfig.colors.gold }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Navigation className="w-5 h-5" />
              Navigate Now
            </motion.a>

            <div className="text-center">
              <p className="text-sm opacity-60" style={{ color: weddingConfig.colors.foreground }}>
                Click to open in Google Maps
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
