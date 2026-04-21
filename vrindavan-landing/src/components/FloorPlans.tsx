import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, FileDown, CheckCircle } from 'lucide-react';

interface FloorPlansProps {
  onUnlock: () => void;
  isUnlocked: boolean;
}

const towerTabs = [
  { id: 'A', label: 'Tower A', units: '3120 & 3375 Sq.Ft · 4 BHK' },
  { id: 'B', label: 'Tower B', units: '2790 – 3120 Sq.Ft · 4 BHK' },
  { id: 'C', label: 'Tower C', units: '3120 Sq.Ft · 4 BHK' },
  { id: 'D', label: 'Tower D', units: '2790 – 2835 Sq.Ft · 4 BHK' },
  { id: 'E', label: 'Tower E', units: '1475 – 2400 Sq.Ft · 2 & 3 BHK' },
  { id: 'F', label: 'Tower F', units: '1475 – 2400 Sq.Ft · 2 & 3 BHK' },
  { id: 'G', label: 'Tower G', units: '1475 – 2190 Sq.Ft · 2 & 3 BHK' },
  { id: 'H', label: 'Tower H', units: '1475 – 2190 Sq.Ft · 2 & 3 BHK' },
];

export default function FloorPlans({ onUnlock, isUnlocked }: FloorPlansProps) {
  const [activeTab, setActiveTab] = useState('A');
  const activeTower = towerTabs.find(t => t.id === activeTab)!;

  return (
    <section className="py-16 md:py-24 bg-brand-paper relative border-t border-brand-gold/10 overflow-hidden flex items-center lg:min-h-[700px]">
      
      {/* Background radial */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-brand-gold/5 blur-[150px] rounded-full pointer-events-none transform-gpu" />

      <div className="container mx-auto px-6 lg:flex lg:items-center lg:gap-16 relative z-10">
        
        {/* Left container: Text & Buttons */}
        <div className="mb-12 lg:mb-0 lg:w-5/12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-gold/80 text-[10px] font-bold tracking-[0.3em] uppercase block mb-4"
          >
            Architectural Excellence
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-[4rem] font-sans tracking-tight font-light leading-[1.05] mb-10 text-white drop-shadow-sm"
          >
            Masterfully <br className="hidden lg:block"/>
            <span className="font-serif italic font-light text-gradient block lg:mt-1">Planned Spaces</span>
          </motion.h2>

          <p className="text-brand-ink-light font-light text-sm md:text-base leading-relaxed mb-8 max-w-md">
            Select a tower to request the high-resolution architectural layouts, dimensions, and spacing configurations.
          </p>

          <div className="flex flex-wrap gap-2 md:gap-3 max-w-lg">
            {towerTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2.5 rounded-full text-[11px] font-medium tracking-[0.08em] transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-brand-gold/15 text-brand-gold border border-brand-gold/50 shadow-[0_0_15px_rgba(201,168,119,0.15)]'
                    : 'glass-panel text-white/50 border border-white/5 hover:border-brand-gold/30 hover:text-white hover:bg-brand-gold/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right container: The blurred graphic */}
        <div className="lg:w-7/12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative glass-panel rounded-3xl overflow-hidden border border-brand-gold/15 shadow-2xl group w-full md:w-4/5 lg:w-full mx-auto"
            >
              
              {/* Static Floor Plan Background (Always blurred) */}
              <div className="relative w-full aspect-[4/3] md:aspect-[16/10] overflow-hidden bg-[#121212]">
                <img
                  src="/floorplans/10.jpg"
                  alt="Vrindavan Floor Plan"
                  className="w-full h-full object-cover opacity-30 transform scale-105 group-hover:scale-110 transition-transform duration-[5s] ease-out mix-blend-screen filter blur-[8px]"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#120810]/95 via-[#120810]/60 to-transparent" />
              </div>

              {/* Status Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/50 mb-6 backdrop-blur-md">
                    <Lock size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-sans tracking-tight font-medium mb-3 text-white">View Floor Plans</h3>
                  <p className="text-white/50 mb-8 font-light tracking-wide text-sm max-w-sm">
                    Access the highly detailed architectural layouts, dimensions and configurations for <span className="text-white/90 font-medium">{activeTower.label}</span>.
                  </p>
                  <button
                    onClick={onUnlock}
                    className="btn-gold group-hover:scale-105 transition-transform duration-300"
                  >
                    <FileDown size={18} />
                    View Floor Plans
                  </button>
                </div>
              </div>

              {/* Bottom Info Bar */}
              <div className="absolute bottom-0 left-0 right-0 px-6 py-4 border-t border-brand-gold/10 bg-black/40 backdrop-blur-md flex justify-between items-center">
                 <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-brand-gold/80">
                   {activeTower.label}
                 </p>
                 <p className="text-[9px] md:text-[10px] font-medium tracking-widest text-white/50 uppercase">
                    {activeTower.units}
                 </p>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>
        
      </div>
    </section>
  );
}
