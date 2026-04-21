import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

// ── Edit specs here ────────────────────────────────────────────────
// visibleSpecs  → always shown (keep 8–10 items)
// hiddenSpecs   → revealed on "View All" tap
const visibleSpecs = [
  {
    title: "Structure",
    desc: "RCC shear wall technology with M40-grade concrete; seismically designed for zone II compliance",
  },
  {
    title: "Flooring — Living & Dining",
    desc: "1200×1800 mm premium vitrified tiles in living, dining and master bedroom",
  },
  {
    title: "Flooring — Bedrooms",
    desc: "800×1200 mm vitrified tiles in all bedrooms; anti-skid ceramic tiles on balconies",
  },
  {
    title: "Walls & Paint",
    desc: "Internal: gypsum plaster with premium acrylic emulsion; external: weatherproof texture paint",
  },
  {
    title: "Main Door",
    desc: "8-ft engineered teak wood frame with decorative laminate & heavy-duty hardware",
  },
  {
    title: "Windows",
    desc: "UPVC sliding windows with tinted glass; MS railing with toughened glass on all balconies",
  },
  {
    title: "Kitchen",
    desc: "Black galaxy granite counter, SS sink, ceramic dado tiling up to 600 mm, provision for chimney & RO",
  },
  {
    title: "Bathrooms",
    desc: "Floor-to-ceiling glazed tiles; branded CP fittings (Jaquar or equivalent); wall-hung EWC",
  },
];

const hiddenSpecs = [
  {
    title: "Electrical",
    desc: "MCB / ELCB distribution panel; concealed copper wiring; AC power points in all bedrooms & living room",
  },
  {
    title: "Power Backup",
    desc: "100% DG backup for all common areas & lifts; limited backup for each apartment",
  },
  {
    title: "Lifts",
    desc: "2 high-speed passenger lifts + 1 service lift per tower (Otis / Mitsubishi or equivalent)",
  },
  {
    title: "Security",
    desc: "Video door phone, perimeter CCTV, boom barriers at entry/exit, 24×7 manned security",
  },
  {
    title: "Parking",
    desc: "4-level stilt + basement car parking; EV charging provision at designated bays",
  },
  {
    title: "Water Supply",
    desc: "WTP to potable standards + sewage treatment plant (STP); underground sump with overhead tank per tower",
  },
  {
    title: "Fire Safety",
    desc: "Pressurised fire hydrant system, automatic sprinklers, smoke detectors & dedicated fire escape stairway on every floor",
  },
  {
    title: "Landscaping",
    desc: "Professionally designed podium garden, water features, tree-lined promenades across 9.75 acres",
  },
  {
    title: "Smart Home",
    desc: "Pre-wired for home automation; intercom network connecting apartments to lobby",
  },
];
// ──────────────────────────────────────────────────────────────────

interface SpecCardProps {
  title: string;
  desc: string;
  index: number;
}

function SpecCard({ title, desc, index }: SpecCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-2 p-5 bg-brand-surface border border-white/[0.05] rounded-2xl hover:border-brand-gold/15 hover:bg-brand-surface-2 transition-all duration-300"
    >
      <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-gold/60">{title}</p>
      <p className="text-brand-ink-light text-[13px] font-light leading-relaxed">{desc}</p>
    </motion.div>
  );
}

export default function Specifications({ onDownload }: { onDownload: () => void }) {
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="py-20 md:py-28 bg-brand-paper relative border-t border-brand-ink/5">
      <div className="container mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-5">
          <h2 className="text-3xl md:text-5xl font-sans tracking-tighter font-medium text-brand-ink">
            Technical <span className="font-serif italic text-brand-ink-light font-light">Excellence</span>
          </h2>
          <button
            onClick={onDownload}
            className="btn-gold text-[11px] px-5 py-2.5"
          >
            Download Full Specs
          </button>
        </div>

        {/* Always-visible specs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {visibleSpecs.map((spec, i) => (
            <SpecCard key={spec.title} {...spec} index={i} />
          ))}
        </div>

        {/* Hidden specs — expands on toggle */}
        <AnimatePresence>
          {showAll && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
                {hiddenSpecs.map((spec, i) => (
                  <SpecCard key={spec.title} {...spec} index={i} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle button */}
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setShowAll(v => !v)}
            className="flex items-center gap-2 px-6 py-3 glass-panel rounded-full text-xs font-medium tracking-widest uppercase text-brand-ink/60 hover:text-brand-gold hover:border-brand-gold/20 transition-all duration-300"
          >
            <span>{showAll ? 'Show Less' : `View All Specifications (${hiddenSpecs.length} more)`}</span>
            <motion.div animate={{ rotate: showAll ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <ChevronDown size={14} />
            </motion.div>
          </button>
        </div>

      </div>
    </section>
  );
}
