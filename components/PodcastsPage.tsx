import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useData } from '../contexts/DataContext';

const PodcastsPage: React.FC = () => {
  const { podcasts } = useData();

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-paper">
      <div className="max-w-7xl mx-auto">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 border-b border-neutral-200 pb-8"
        >
          <h1 className="font-serif text-5xl md:text-7xl mb-6">Podcast Library</h1>
          <p className="font-sans text-xs tracking-[0.2em] text-neutral-500 uppercase">Deep dives into business and law</p>
        </motion.div>

        <div className="flex flex-col border-t border-neutral-200">
          {podcasts.map((pod, i) => (
            <motion.a 
                href={pod.link || "#"}
                target={pod.link ? "_blank" : "_self"}
                rel="noopener noreferrer"
                key={pod.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col md:flex-row md:items-center justify-between py-8 border-b border-neutral-200 group cursor-pointer hover:bg-subtle transition-colors px-4"
            >
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center shrink-0 group-hover:bg-black group-hover:border-black transition-colors overflow-hidden relative">
                    {pod.imageUrl ? (
                        <img src={pod.imageUrl} alt={pod.title} className="w-full h-full object-cover" />
                    ) : (
                        <Play className="w-4 h-4 text-black group-hover:text-white ml-1 relative z-10" />
                    )}
                </div>
                <div>
                    <h3 className="font-serif text-2xl mb-1 group-hover:underline decoration-1 underline-offset-4">{pod.title}</h3>
                    <p className="font-sans text-sm text-neutral-500">{pod.episode}</p>
                </div>
              </div>
              <div className="mt-4 md:mt-0 pl-[4.5rem] md:pl-0">
                  <span className="font-sans text-xs font-bold tracking-widest text-neutral-400">{pod.duration}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PodcastsPage;