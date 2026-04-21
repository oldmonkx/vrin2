import React from 'react';
import { motion } from 'motion/react';

const highlights = [
  {
    subtitle: "WELLNESS & LEISURE",
    title: "The Grand Clubhouse",
    stat: "1,35,000 Sq.Ft",
    copy: "A sanctuary of indulgence draped in vertical gardens — bespoke amenities designed for those who appreciate the finest.",
    image: "/3d-renders/3646_Vrindavan_Namishree__Kondapur_Image_09.jpg",
  },
  {
    subtitle: "NATURE & TRANQUILITY",
    title: "A Sanctuary of Green",
    stat: "9.75 Acres",
    copy: "Pristine water features, quiet promenades, and lush courtyards — a private oasis at the heart of Kondapur.",
    image: "/3d-renders/3646_Vrindavan_Namishree__Kondapur_Image_12.jpg",
  },
];

export default function Highlights() {
  return (
    <section id="highlights" className="py-16 md:py-20 lg:py-24 relative overflow-hidden bg-brand-surface border-t border-brand-gold/5 flex items-center lg:min-h-[700px]">
      
      {/* Luxury Background Glows - GPU hardware acceleration applied to prevent scroll lag */}
      <div className="absolute top-1/2 left-1/4 w-[500px] lg:w-[800px] h-[500px] lg:h-[800px] bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 transform-gpu" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-brand-violet/5 blur-[100px] pointer-events-none -translate-y-1/2 transform-gpu" />

      <div className="container mx-auto px-5 md:px-8 relative z-10 lg:flex lg:items-center lg:gap-12 xl:gap-20">

        {/* Left Column: Section Heading */}
        <div className="mb-10 lg:mb-0 lg:w-[35%] flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-gold/80 text-[10px] font-bold tracking-[0.3em] uppercase block mb-3 lg:mb-5"
          >
            Life at Vrindavan
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.7 }}
            className="text-4xl md:text-5xl lg:text-[4.5rem] font-sans tracking-tight font-light leading-[1.05] max-w-lg text-white drop-shadow-sm"
          >
            Where every detail <br className="hidden md:block lg:hidden"/>
            <span className="font-serif italic font-light text-gradient block lg:mt-2">is a luxury.</span>
          </motion.h2>
          <div className="w-8 lg:w-16 h-px bg-brand-gold/40 mt-6 lg:mt-10 mx-auto lg:mx-0"></div>
        </div>

        {/* Right Column: Cards */}
        <div className="flex flex-col gap-6 md:flex-row md:gap-6 lg:w-[65%] items-center md:items-start lg:items-stretch">
          {highlights.map((h, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + (i * 0.15), duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`w-full md:w-1/2 relative overflow-hidden rounded-[2rem] group cursor-pointer glass-panel border border-brand-gold/10 hover:border-brand-gold/30 transition-colors duration-500 shadow-2xl h-[380px] lg:h-[480px]`}
            >
              {/* Image */}
              <div className="absolute inset-0 w-full h-full">
                <img
                  src={h.image}
                  alt={h.title}
                  className="w-full h-full object-cover transition-transform duration-[4s] ease-out group-hover:scale-[1.08]"
                />
              </div>

              {/* Sophisticated gradient for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1020]/95 via-[#1E1020]/40 to-transparent group-hover:via-[#1E1020]/50 transition-colors duration-700" />
              
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-gold/10 via-transparent to-transparent pointer-events-none" />

              {/* Text block pinned to bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex flex-col z-10 transition-transform duration-500 lg:group-hover:-translate-y-2">

                {/* Subtitle pill */}
                <span className="inline-flex items-center gap-3 mb-3">
                  <span className="h-px w-5 lg:w-6 bg-brand-gold/60" />
                  <span className="text-brand-gold text-[9px] md:text-[10px] font-bold tracking-[0.25em] uppercase">
                    {h.subtitle}
                  </span>
                </span>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-serif italic text-white drop-shadow-md mb-2">
                  {h.title}
                </h3>

                {/* Body */}
                <p className="text-brand-ink-light text-xs md:text-sm font-light leading-relaxed mb-5 max-w-[90%] md:max-w-xs">
                  {h.copy}
                </p>

                {/* Stat */}
                <div className="border-t border-brand-gold/15 pt-4 pb-1">
                  <span className="text-white font-sans font-medium text-sm md:text-base tracking-wide flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold block" />
                    {h.stat}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
