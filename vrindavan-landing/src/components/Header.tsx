import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onBookVisit: () => void;
}

export default function Header({ onBookVisit }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'h-16 glass-nav' : 'h-24 bg-transparent'
      }`}
    >
      <div className="container mx-auto h-full px-6 flex items-center justify-between">
        {/* Left: Brand */}
        <div className="flex items-center">
          <img src="/namishree-logo-white.svg" alt="Namishree" className="h-4 md:h-5 object-contain opacity-80" />
        </div>

        {/* Center: VRINDAVAN Logo removed as per request */}

        {/* Right: CTA Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={onBookVisit}
            className="hidden md:block px-5 py-2 rounded-full text-[11px] font-medium tracking-[0.1em] border border-brand-gold/40 text-brand-gold bg-brand-gold/5 hover:bg-brand-gold/12 hover:border-brand-gold/70 transition-all duration-300"
          >
            Book Site Visit
          </button>
          
          <button 
            className="md:hidden p-2 text-brand-ink/80 hover:text-brand-ink transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full left-0 right-0 glass-panel border-t-0 p-6 md:hidden"
          >
            <nav className="flex flex-col gap-6 text-center">
              <a href="#overview" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium tracking-widest uppercase text-brand-ink/70 hover:text-brand-ink transition-colors">Overview</a>
              <a href="#configurations" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium tracking-widest uppercase text-brand-ink/70 hover:text-brand-ink transition-colors">Residences</a>
              <a href="#amenities" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium tracking-widest uppercase text-brand-ink/70 hover:text-brand-ink transition-colors">Amenities</a>
              <a href="#location" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-medium tracking-widest uppercase text-brand-ink/70 hover:text-brand-ink transition-colors">Location</a>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onBookVisit();
                }}
                className="w-full py-4 rounded-2xl text-sm font-medium mt-4 border border-brand-gold/40 text-brand-gold bg-brand-gold/8 tracking-wide"
              >
                Book Site Visit
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
