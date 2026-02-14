import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="about" ref={containerRef} className="w-full flex flex-col border-t border-b border-neutral-200 bg-paper">
      
      {/* Editorial Content - Full Width Centered */}
      <div className="w-full p-12 lg:p-24 flex flex-col justify-center items-center relative">
        <div className="max-w-3xl w-full">
          <span className="font-sans text-xs tracking-[0.2em] text-neutral-400 mb-12 block uppercase">Profile</span>
          
          <h2 className="font-serif text-5xl md:text-6xl text-ink mb-12 leading-tight">
            Roots & Values
          </h2>
          
          <div className="font-serif text-xl md:text-2xl text-neutral-700 leading-relaxed space-y-8">
            <p>I’m a senior business lawyer with a long, solid, public and transparent track record that I gained by practising business law and corporate management. I have more than 40 years of experience — having been admitted to Genoa’s Bar Association at 26 years old, on May 2nd, 1985. Beyond the legal profession — throughout my high school summers, I was regularly employed as a sailor, and I have served in the Italian Army following my university degree. I have always been a keen sportsman, and I am now the President of a top-tier Italian water polo team. <br /> I am also the proud father of Giovanni, a startupper, and Virginia, a trainee lawyer in a top-tier international law firm in Milan.</p>
          </div>

          <div className="mt-24 pt-8 border-t border-neutral-200 flex justify-between items-end">
             <div className="font-sans text-xs font-bold tracking-widest">SINCE 1985</div>
             <div className="font-serif text-4xl italic text-neutral-300">38+ Years</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;