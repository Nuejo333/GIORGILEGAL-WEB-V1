import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex flex-col justify-center items-center px-6 overflow-hidden bg-paper">
      
      <div className="z-10 text-center max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          {/* Main Title - Single Line */}
          <h1 className="font-serif text-[12vw] md:text-[8vw] leading-none tracking-tighter text-ink mb-6 md:mb-8 whitespace-nowrap">
            GIORGI LEGAL
          </h1>

          {/* Separator */}
          <div className="w-12 h-[1px] bg-black/20 my-6"></div>

          {/* Subtitle & Description */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 font-sans text-sm md:text-base tracking-wide text-neutral-600 uppercase">
             <span>Est. 1985</span>
             <span className="hidden md:inline-block w-1 h-1 rounded-full bg-neutral-300"></span>
             <span>Business Lawyers</span>
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-8 font-serif italic text-xl md:text-2xl text-neutral-500"
          >
            "Legal strategy for complex enterprises."
          </motion.p>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <div className="h-12 w-[1px] bg-gradient-to-b from-black/0 via-black/40 to-black/0"></div>
      </motion.div>
    </section>
  );
};

export default Hero;