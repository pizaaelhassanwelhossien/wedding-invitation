'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../wedding-config';
import { Send, Check } from 'lucide-react';

export default function RSVPSection() {
  const [formData, setFormData] = useState({
    attending: 'yes',
    name: '',
    phone: '',
    guestCount: 1,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Store in local storage
    const rsvpData = JSON.parse(localStorage.getItem('wedding_rsvp') || '[]');
    rsvpData.push({
      ...formData,
      timestamp: new Date().toISOString(),
    });
    localStorage.setItem('wedding_rsvp', JSON.stringify(rsvpData));
    
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        attending: 'yes',
        name: '',
        phone: '',
        guestCount: 1,
        message: '',
      });
    }, 3000);
  };

  if (!weddingConfig.rsvp.enabled) return null;

  return (
    <section id="rsvp" className="py-20 md:py-32 px-6 relative">
      <div className="max-w-2xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-4" style={{ color: weddingConfig.colors.foreground }}>
            Leave a Message
          </h2>
          <p className="text-sm tracking-[0.2em] uppercase opacity-70" style={{ color: weddingConfig.colors.foreground }}>
            Share your love, wishes, or a note for the happy couple!
          </p>
        </motion.div>

        <motion.div
          className="bg-white/60 backdrop-blur-md rounded-2xl p-6 md:p-8 border shadow-xl"
          style={{ borderColor: weddingConfig.colors.secondary }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {submitted ? (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: weddingConfig.colors.gold }}>
                <Check className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-serif mb-2" style={{ color: weddingConfig.colors.foreground }}>
                Thank You!
              </h3>
              <p className="opacity-70" style={{ color: weddingConfig.colors.foreground }}>
                Your message has been sent successfully.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Attendance */}
              <fieldset>
                <legend className="text-sm font-medium mb-3" style={{ color: weddingConfig.colors.foreground }}>
                  Will you be attending? *
                </legend>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-white/50 transition-colors">
                    <input
                      type="radio"
                      required
                      className="w-4 h-4"
                      style={{ accentColor: weddingConfig.colors.gold }}
                      name="attending"
                      value="yes"
                      checked={formData.attending === 'yes'}
                      onChange={(e) => setFormData({ ...formData, attending: e.target.value })}
                    />
                    <span style={{ color: weddingConfig.colors.foreground }}>Yes, I'll be there</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-white/50 transition-colors">
                    <input
                      type="radio"
                      required
                      className="w-4 h-4"
                      style={{ accentColor: weddingConfig.colors.gold }}
                      name="attending"
                      value="no"
                      checked={formData.attending === 'no'}
                      onChange={(e) => setFormData({ ...formData, attending: e.target.value })}
                    />
                    <span style={{ color: weddingConfig.colors.foreground }}>Sorry, I can't make it</span>
                  </label>
                </div>
              </fieldset>

              {/* Name */}
              <div>
                <label className="text-sm font-medium mb-2 block" style={{ color: weddingConfig.colors.foreground }}>
                  Guest Name(s) *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  maxLength={100}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border bg-white/50 focus:outline-none focus:ring-2 transition-all"
                  style={{ borderColor: weddingConfig.colors.secondary, color: weddingConfig.colors.foreground }}
                />
              </div>

              {/* Phone */}
              {weddingConfig.rsvp.requirePhone && (
                <div>
                  <label className="text-sm font-medium mb-2 block" style={{ color: weddingConfig.colors.foreground }}>
                    Contact Phone *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+20 100 000 0000"
                    maxLength={40}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border bg-white/50 focus:outline-none focus:ring-2 transition-all"
                    style={{ borderColor: weddingConfig.colors.secondary, color: weddingConfig.colors.foreground }}
                  />
                </div>
              )}

              {/* Guest Count */}
              {weddingConfig.rsvp.allowGuestCount && (
                <div>
                  <label className="text-sm font-medium mb-2 block" style={{ color: weddingConfig.colors.foreground }}>
                    How many guests in total?
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, guestCount: Math.max(1, formData.guestCount - 1) })}
                      className="w-10 h-10 rounded-lg border flex items-center justify-center hover:bg-white/50 transition-colors"
                      style={{ borderColor: weddingConfig.colors.secondary }}
                    >
                      −
                    </button>
                    <span className="text-xl w-8 text-center" style={{ color: weddingConfig.colors.foreground }}>
                      {formData.guestCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, guestCount: formData.guestCount + 1 })}
                      className="w-10 h-10 rounded-lg border flex items-center justify-center hover:bg-white/50 transition-colors"
                      style={{ borderColor: weddingConfig.colors.secondary }}
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {/* Message */}
              <div>
                <label className="text-sm font-medium mb-2 block" style={{ color: weddingConfig.colors.foreground }}>
                  Your Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Write us a few words..."
                  maxLength={1000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border bg-white/50 focus:outline-none focus:ring-2 transition-all resize-none"
                  style={{ borderColor: weddingConfig.colors.secondary, color: weddingConfig.colors.foreground }}
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-lg text-white font-medium tracking-wide transition-all"
                style={{ backgroundColor: weddingConfig.colors.gold }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send className="w-5 h-5" />
                Send Message
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
