import React from 'react';
import { Play } from 'lucide-react';

const Vodcast: React.FC = () => {
  return (
    <section id="vodcast" className="py-32 w-full flex flex-col items-center justify-center relative bg-paper overflow-hidden border-t border-neutral-200">
      
      <div className="relative z-10 w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full flex items-center justify-center group cursor-pointer border border-neutral-200 hover:border-neutral-400 transition-all duration-700 bg-white">
        
        {/* Hover Effect - Subtle Scale */}
        <div className="absolute inset-0 rounded-full bg-subtle opacity-0 group-hover:opacity-100 transition-opacity duration-700 scale-90 group-hover:scale-100" />
        
        <div className="relative z-20 flex flex-col items-center text-center p-8">
          <div className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center mb-6 group-hover:bg-black group-hover:border-black transition-all duration-300">
            <Play className="w-4 h-4 text-black group-hover:text-white ml-1 transition-colors" />
          </div>
          
          <h2 className="font-serif text-4xl md:text-5xl italic text-ink mb-3">Public Talks</h2>
          <p className="font-sans text-xs tracking-[0.2em] text-neutral-400 uppercase">Coming soon on YouTube</p>
        </div>
      </div>
    </section>
  );
};

export default Vodcast;