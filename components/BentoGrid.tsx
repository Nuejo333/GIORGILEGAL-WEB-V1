import React, { useRef } from 'react';
import { Lock, ArrowUpRight, BookOpen, Mic } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookItem } from '../types';

const BentoGrid: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section id="books" className="py-32 px-6 max-w-7xl mx-auto bg-paper">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-neutral-200 pb-8">
        <div>
          <h2 className="font-serif text-5xl md:text-6xl mb-4">The Journal</h2>
          <p className="font-sans text-xs tracking-[0.2em] text-neutral-500 uppercase">Ideas, readings, and connections.</p>
        </div>
        <Link to="/blog" className="hidden md:flex items-center gap-2 font-sans text-xs font-bold uppercase hover:opacity-60 transition-opacity mt-4 md:mt-0">
          Archive <ArrowUpRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-auto">
        {/* Featured Article - Magazine Style */}
        <Link to="/blog" className="md:col-span-2 block">
            <div ref={containerRef} className="relative group overflow-hidden bg-subtle aspect-[4/3] md:aspect-auto h-full min-h-[400px]">
            {/* Image */}
            <motion.div 
                style={{ y, scale: 1.1 }}
                className="absolute inset-0 bg-[url('https://picsum.photos/1200/800?grayscale')] bg-cover bg-center opacity-90 transition-opacity duration-700 grayscale contrast-125" 
            />
            
            <div className="absolute inset-0 bg-white/10 group-hover:bg-transparent transition-colors duration-500" />
            
            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full bg-gradient-to-t from-white via-white/80 to-transparent">
                <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-black mb-4 inline-block border border-black px-2 py-1 bg-white">Latest Release</span>
                <h3 className="font-serif text-3xl md:text-5xl leading-tight mb-4 text-ink">
                Legal Strategy in the Digital Age
                </h3>
                <p className="font-serif italic text-neutral-600 max-w-md">
                An in-depth analysis of the new challenges of corporate governance.
                </p>
            </div>
            </div>
        </Link>

        {/* Article List - Clean & Minimal */}
        <div className="flex flex-col gap-0 border-t border-neutral-200 md:border-t-0">
            {/* Books */}
            <Link to="/books" className="flex-1 py-8 border-b border-neutral-200 flex flex-col justify-center group cursor-pointer hover:bg-subtle transition-colors px-4">
              <div className="flex justify-between items-start mb-2">
                <span className="font-sans text-[10px] uppercase tracking-widest text-neutral-400">Review</span>
                <BookOpen className="w-3 h-3 text-neutral-400 group-hover:text-black" />
              </div>
              <h4 className="font-serif text-xl md:text-2xl text-ink group-hover:italic transition-all">Recommended Books</h4>
            </Link>

            {/* Podcasts */}
            <Link to="/podcasts" className="flex-1 py-8 border-b border-neutral-200 flex flex-col justify-center group cursor-pointer hover:bg-subtle transition-colors px-4">
              <div className="flex justify-between items-start mb-2">
                <span className="font-sans text-[10px] uppercase tracking-widest text-neutral-400">Deep Dive</span>
                <Mic className="w-3 h-3 text-neutral-400 group-hover:text-black" />
              </div>
              <h4 className="font-serif text-xl md:text-2xl text-ink group-hover:italic transition-all">Recommended Podcasts</h4>
            </Link>

            {/* Locked Area */}
            <div className="flex-1 py-8 border-b border-neutral-200 flex flex-col justify-center group cursor-not-allowed hover:bg-subtle transition-colors px-4 opacity-70">
              <div className="flex justify-between items-start mb-2">
                <span className="font-sans text-[10px] uppercase tracking-widest text-neutral-400">Exclusive</span>
                <Lock className="w-3 h-3 text-neutral-400" />
              </div>
              <h4 className="font-serif text-xl md:text-2xl text-ink">Community: Reserved Area</h4>
              <span className="text-[10px] uppercase tracking-wider text-neutral-400 mt-2 block">Login Required</span>
            </div>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;