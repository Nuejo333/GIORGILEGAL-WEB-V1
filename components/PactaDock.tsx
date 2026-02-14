import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PactaItem } from '../types';

const PactaDock: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null);

  const pactaData: PactaItem[] = [
    { id: 'P', letter: 'P', title: 'Privacy', description: 'The Client is the Protagonist. I do not seek the spotlight: any communication is the exclusive responsibility of the client.' },
    { id: 'A1', letter: 'A', title: 'Accountability', description: 'Total Sharing. I answer for every act of mine. I frankly offer my ideas without overpowering the client.' },
    { id: 'C', letter: 'C', title: 'Clearness', description: 'No Ambiguity. Clear and logical language. I explain rights and risks, with special focus to international clients that need to enter in the Italian legal system.' },
    { id: 'T', letter: 'T', title: 'Transparency', description: 'Zero Surprises. Openness on costs and conflicts. Accessible documents, no jargon.' },
    { id: 'A2', letter: 'A', title: 'Affordability', description: 'Real Value. Custom quotes, clear plans, defined expense funds.' },
  ];

  return (
    <section id="pacta" className="py-32 px-6 bg-paper relative border-b border-neutral-200">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center">
          <h2 className="font-serif text-5xl md:text-7xl mb-6">The Pacta Method</h2>
          <p className="font-sans text-xs tracking-[0.2em] text-neutral-400 uppercase">Principles of engagement</p>
        </div>

        {/* Desktop Accordion (md+) - Clean Minimalist */}
        <div className="hidden md:flex h-[500px] gap-px bg-neutral-200 border border-neutral-200">
          {pactaData.map((item) => (
            <motion.div
              key={item.id}
              layout
              onClick={() => setActiveId(activeId === item.id ? null : item.id)}
              className={`relative cursor-pointer overflow-hidden transition-all duration-700 ease-[0.22, 1, 0.36, 1] bg-paper hover:bg-subtle ${
                activeId === item.id ? 'flex-[2.5]' : 'flex-1'
              }`}
            >
              <div className="absolute inset-0 flex flex-col justify-between p-10">
                <div className="flex justify-between items-start">
                  <span className={`font-serif text-4xl italic transition-colors ${activeId === item.id ? 'text-black' : 'text-neutral-300'}`}>
                    {item.letter}.
                  </span>
                  
                  {activeId !== item.id && (
                     <span className="font-sans text-xs uppercase tracking-vertical md:[writing-mode:vertical-rl] text-neutral-400 mt-12">
                       {item.title}
                     </span>
                  )}
                </div>

                <AnimatePresence mode="wait">
                  {activeId === item.id ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: 0.2 }}
                      className="max-w-md"
                    >
                      <h3 className="font-sans text-sm tracking-[0.2em] uppercase mb-6 text-neutral-500">{item.title}</h3>
                      <p className="font-serif text-2xl md:text-3xl leading-snug text-ink">
                        {item.description}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Stack (<md) */}
        <div className="flex md:hidden flex-col border-t border-neutral-200">
            {pactaData.map((item) => (
                <div 
                    key={item.id} 
                    onClick={() => setActiveId(activeId === item.id ? null : item.id)}
                    className="border-b border-neutral-200 transition-colors"
                >
                    <div className="py-8 flex items-center justify-between group">
                         <span className="font-serif text-3xl italic text-neutral-400 group-hover:text-black transition-colors">{item.letter}.</span>
                         <span className="font-sans text-sm uppercase tracking-widest">{item.title}</span>
                    </div>
                    <AnimatePresence>
                        {activeId === item.id && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <p className="font-serif text-xl text-neutral-800 pb-8 leading-relaxed">
                                    {item.description}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default PactaDock;