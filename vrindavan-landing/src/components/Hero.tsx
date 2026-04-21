import React from 'react';
import { motion } from 'motion/react';
import { Download } from 'lucide-react';

interface HeroProps {
  onDownloadBrochure: () => void;
}

export default function Hero({ onDownloadBrochure }: HeroProps) {
  return (
    <section className="relative min-h-[100dvh] w-full flex items-center overflow-hidden bg-brand-paper selection:bg-brand-gold/30">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.5, ease: [0.25, 1, 0.5, 1] }}
          src="/3d-renders/3646_Vrindavan_Namishree__Kondapur_Image_01.jpg"
          alt="Vrindavan Towers"
          className="w-full h-full object-cover object-bottom"
        />
        {/* Advanced vignetting to ensure text readability across all viewports */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-paper/90 via-brand-paper/40 to-transparent md:w-[65%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-paper/95 via-brand-paper/30 to-transparent sm:hidden" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-paper via-brand-paper/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 lg:px-12 xl:px-24 h-full flex flex-col md:flex-row md:items-end justify-between py-24 md:pb-24 md:pt-32 mt-16 md:mt-0">
        
        {/* Left Column: Text & Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="flex flex-col text-white max-w-2xl mt-auto relative z-20"
        >
          <img 
            src="/vrindavan-logo-white.svg" 
            alt="Vrindavan" 
            className="h-[60px] md:h-[60px] object-contain object-left mb-6 md:mb-8 filter drop-shadow-[0_4px_20px_rgba(255,255,255,0.4)]"
          />
          <div className="overflow-hidden mb-4">
             <motion.p 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5, duration: 0.8 }}
               className="text-[10px] md:text-xs font-semibold tracking-[0.4em] uppercase text-brand-gold"
             >
               Live in the Heart of Kondapur
             </motion.p>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-serif tracking-tight font-light mb-6 text-brand-ink drop-shadow-lg leading-[1.05]">
            The pride of <br className="hidden md:block" /><span className="italic text-white">Kondapur</span>
          </h1>
          
          <p className="mb-10 text-sm md:text-base font-light opacity-80 leading-relaxed text-brand-ink-light max-w-md">
            Live amidst endless sky and architectural grandeur.<br/>
            <span className="text-white font-medium">8 Towers</span> <span className="opacity-50 mx-2">|</span> <span className="text-white font-medium">G+52 floors</span> <span className="opacity-50 mx-2">|</span> <span className="text-white font-medium">76% Open Area</span>
          </p>
          
          <div className="flex flex-row items-center gap-8 md:gap-14 mb-10">
             <div className="flex flex-col">
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase mb-2 text-brand-gold/70">Spread Across</span>
              <span className="text-3xl md:text-[2.5rem] font-light text-white stat-num">9.75 <span className="text-xl font-light text-white/50 lowercase font-serif italic">acres</span></span>
            </div>
            <div className="h-12 w-px bg-gradient-to-b from-brand-gold/0 via-brand-gold/30 to-brand-gold/0"></div>
            <div className="flex flex-col">
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase mb-2 text-brand-gold/70">Handover</span>
              <span className="text-3xl md:text-[2.5rem] font-light text-white stat-num">Aug <span className="text-xl font-light text-white/50 font-serif italic">2029</span></span>
            </div>
          </div>

          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 1, duration: 0.8 }}
          >
            <button
              onClick={onDownloadBrochure}
              className="btn-champagne self-start hover:scale-[1.02] active:scale-[0.98] transition-transform"
            >
              <Download size={18} className="mr-1" />
              Download Brochure
            </button>
          </motion.div>
        </motion.div>

        {/* Right Column (Desktop) / Middle (Mobile): RERA Box */}
        <motion.div 
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 1, delay: 0.8 }}
           className="mt-16 md:mt-0 md:absolute md:top-40 md:right-12 lg:right-24 glass-panel p-5 w-full md:w-[320px] flex flex-col gap-3 rounded-lg border border-brand-gold/20"
        >
          <div className="border-b border-brand-gold/10 pb-3">
            <p className="text-[9px] text-brand-gold/60 tracking-[0.2em] uppercase font-medium">Layout Permission No.</p>
            <p className="text-xs md:text-sm text-brand-ink font-medium mt-1 tracking-wide">File No. 042365/SKP/R1/U6/HMDA</p>
          </div>
          <div className="pt-1">
            <p className="text-[9px] text-brand-gold/60 tracking-[0.2em] uppercase font-medium">
              TG RERA Registration No.
            </p>
            <span className="text-base md:text-lg font-bold text-white tracking-widest block mt-1">P02400008653</span>
            <a href="https://rera.telangana.gov.in" target="_blank" rel="noopener noreferrer" className="text-[10px] text-brand-cyan/70 hover:text-brand-cyan mt-3 inline-block transition-colors border-b border-brand-cyan/20 pb-0.5">
              Verify on rera.telangana.gov.in
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
