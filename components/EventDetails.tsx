'use client';

import { motion } from 'framer-motion';
import { weddingConfig } from '../wedding-config';
import { Clock, MapPin, Calendar } from 'lucide-react';

export default function EventDetails() {
  const EventCard = ({ icon: Icon, title, time, description }: { icon: any; title: string; time: string; description: string }) => (
    <motion.div
      className="bg-white/60 backdrop-blur-md rounded-2xl p-6 md:p-8 border shadow-lg"
      style={{ borderColor: weddingConfig.colors.secondary }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-full" style={{ backgroundColor: weddingConfig.colors.gold }}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl md:text-2xl font-serif mb-2" style={{ color: weddingConfig.colors.foreground }}>
            {title}
          </h3>
          <p className="text-sm font-medium mb-2" style={{ color: weddingConfig.colors.gold }}>
            {time}
          </p>
          <p className="text-sm opacity-80 leading-relaxed" style={{ color: weddingConfig.colors.foreground }}>
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section className="py-20 md:py-32 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10" style={{ backgroundColor: weddingConfig.colors.gold, filter: 'blur(150px)' }} />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10" style={{ backgroundColor: weddingConfig.colors.secondary, filter: 'blur(120px)' }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-4" style={{ color: weddingConfig.colors.foreground }}>
            When & Where
          </h2>
          <p className="text-lg md:text-xl font-serif" style={{ color: weddingConfig.colors.gold }}>
            {weddingConfig.venue.shortName}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <EventCard
            icon={Calendar}
            title="The Date"
            time={weddingConfig.wedding.displayDate}
            description={`${weddingConfig.wedding.dayOfWeek}, ${weddingConfig.wedding.startTime} - ${weddingConfig.wedding.endTime}`}
          />
          <EventCard
            icon={MapPin}
            title="The Venue"
            time={weddingConfig.venue.name}
            description={`${weddingConfig.venue.city}, ${weddingConfig.venue.country}`}
          />
        </div>

        {/* Schedule */}
        <motion.div
          className="bg-white/60 backdrop-blur-md rounded-2xl p-6 md:p-8 border"
          style={{ borderColor: weddingConfig.colors.secondary }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="text-2xl md:text-3xl font-serif mb-6 text-center" style={{ color: weddingConfig.colors.foreground }}>
            Schedule of Events
          </h3>
          <div className="space-y-4">
            {weddingConfig.schedule.map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/40"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="p-2 rounded-full" style={{ backgroundColor: weddingConfig.colors.gold }}>
                  <Clock className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium" style={{ color: weddingConfig.colors.foreground }}>
                    {item.title}
                  </p>
                  <p className="text-sm opacity-70" style={{ color: weddingConfig.colors.foreground }}>
                    {item.description}
                  </p>
                </div>
                <p className="text-sm font-medium tabular-nums" style={{ color: weddingConfig.colors.gold }}>
                  {item.time}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Dress Code */}
        <motion.div
          className="mt-12 grid md:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 md:p-8 border" style={{ borderColor: weddingConfig.colors.secondary }}>
            <h3 className="text-2xl font-serif mb-3" style={{ color: weddingConfig.colors.gold }}>
              Women
            </h3>
            <p className="opacity-80" style={{ color: weddingConfig.colors.foreground }}>
              {weddingConfig.dressCode.women}
            </p>
          </div>
          <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 md:p-8 border" style={{ borderColor: weddingConfig.colors.secondary }}>
            <h3 className="text-2xl font-serif mb-3" style={{ color: weddingConfig.colors.gold }}>
              Men
            </h3>
            <p className="opacity-80" style={{ color: weddingConfig.colors.foreground }}>
              {weddingConfig.dressCode.men}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
