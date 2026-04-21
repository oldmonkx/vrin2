import React from 'react';
import { motion } from 'motion/react';
import { MapPin, QrCode } from 'lucide-react';

const proximities = [
  { label: "HITECH City", time: "3 min" },
  { label: "Financial District", time: "8 min" },
  { label: "Sancta Maria School", time: "2 min" },
  { label: "KIMS Hospital", time: "10 min" },
  { label: "University of Hyderabad", time: "12 min" },
  { label: "Gachibowli", time: "10 min" },
  { label: "TCS / Infosys", time: "10-15 min" },
  { label: "Mumbai Highway", time: "Direct" },
];

export default function Location() {
  return (
    <section id="location" className="py-32 bg-brand-surface relative">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-sans tracking-tighter font-medium mb-6 text-brand-ink"
          >
            The Kondapur <span className="font-serif italic text-brand-ink-light font-light">Advantage</span>
          </motion.h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-stretch">
          {/* Left: Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 rounded-[2rem] overflow-hidden relative group glass-panel p-2"
          >
            <div className="w-full rounded-[1.5rem] overflow-hidden relative" style={{ height: '320px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.629365990279!2d78.33277872516702!3d17.477444933425236!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93d45182655b%3A0x25d482f08958ab61!2sVrindavan%20by%20Namishree%20Marketing%20and%20Sale%20Office!5e0!3m2!1sen!2sin!4v1776705365388!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) contrast(1.1) opacity(0.85)', display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="transition-all duration-700 opacity-85 group-hover:opacity-100"
              />
              {/* Transparent tap overlay — opens Google Maps app on mobile */}
              <a
                href="https://www.google.com/maps/place/Vrindavan+by+Namishree+Marketing+and+Sale+Office/@17.4774449,78.3327787,17z"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open in Google Maps"
                className="absolute inset-0 z-10"
              />
              <div className="absolute bottom-6 left-6 p-4 glass-panel rounded-2xl flex items-center gap-4">
                <div className="p-2 bg-brand-cyan/20 border border-brand-cyan/30 rounded-xl">
                  <QrCode size={32} className="text-brand-cyan" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-white">Scan for Location</p>
                  <p className="text-[10px] text-white/50">Open in Google Maps</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Proximity Cards */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {proximities.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 glass-panel rounded-[2rem] flex items-center justify-between group hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <MapPin size={18} className="text-brand-ink/30 group-hover:text-brand-ink transition-colors" />
                  <span className="font-medium text-sm tracking-wide text-brand-ink/80 group-hover:text-brand-ink">{item.label}</span>
                </div>
                <div className="text-brand-gold text-xs font-serif italic shimmer">
                  {item.time}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
