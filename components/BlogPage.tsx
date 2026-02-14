import React from 'react';
import { motion } from 'framer-motion';
import { useData } from '../contexts/DataContext';

const BlogPage: React.FC = () => {
  const { articles } = useData();

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-paper">
      <div className="max-w-4xl mx-auto">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 text-center"
        >
          <span className="font-sans text-xs tracking-[0.2em] text-neutral-500 uppercase mb-4 block">The Journal</span>
          <h1 className="font-serif text-5xl md:text-7xl mb-8">Latest Insights</h1>
          <div className="w-12 h-[1px] bg-black/20 mx-auto"></div>
        </motion.div>

        <div className="space-y-12">
          {articles.map((article, i) => (
            <motion.a 
                href={article.link || "#"}
                target={article.link ? "_blank" : "_self"}
                rel="noopener noreferrer"
                key={article.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer block"
            >
              {article.imageUrl && (
                  <div className="w-full h-64 md:h-80 mb-6 overflow-hidden">
                      <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  </div>
              )}
              <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-2 border-b border-black/10 pb-2">
                 <span className="font-sans text-xs font-bold tracking-widest uppercase text-neutral-400 mb-1 md:mb-0 group-hover:text-black transition-colors">{article.category}</span>
                 <span className="font-sans text-[10px] tracking-widest text-neutral-400">{article.date}</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl leading-tight group-hover:italic transition-all">
                {article.title}
              </h2>
              <p className="font-serif text-neutral-500 mt-4 leading-relaxed line-clamp-2">
                {article.excerpt}
              </p>
              <div className="mt-4 font-sans text-xs underline underline-offset-4 decoration-neutral-300 group-hover:decoration-black transition-all">Read Article</div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;