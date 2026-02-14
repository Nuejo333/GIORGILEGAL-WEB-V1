import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-neutral-200 bg-paper">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="flex flex-col gap-1">
          <h3 className="font-serif text-xl font-bold tracking-tight text-ink">Giorgi Legal</h3>
          <p className="font-sans text-xs tracking-widest text-neutral-500 uppercase">Genoa, Italy</p>
          <p className="font-sans text-[10px] tracking-widest text-neutral-400 uppercase mt-1">P.IVA 01464200995</p>
        </div>
        
        <div className="flex gap-8 font-sans text-xs tracking-[0.1em] text-neutral-500 uppercase">
          <a 
            href="https://www.linkedin.com/in/giorgio-giorgi-47936a1b6/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-black transition-colors"
          >
            LinkedIn
          </a>
          <a 
            href="mailto:giorgio.giorgi@giorgilegal.it" 
            className="hover:text-black transition-colors"
          >
            Email
          </a>
          <a href="#" className="hover:text-black transition-colors">Privacy</a>
        </div>

        <div className="text-right">
           <p className="font-serif italic text-xs text-neutral-400">
             © 2026 Giorgi Legal.
           </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;