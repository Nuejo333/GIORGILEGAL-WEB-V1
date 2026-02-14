import React from 'react';
import { motion } from 'framer-motion';
import { useData } from '../contexts/DataContext';

const BooksPage: React.FC = () => {
  const { books } = useData();

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-paper">
      <div className="max-w-7xl mx-auto">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 border-b border-neutral-200 pb-8"
        >
          <h1 className="font-serif text-5xl md:text-7xl mb-6">Recommended Books</h1>
          <p className="font-sans text-xs tracking-[0.2em] text-neutral-500 uppercase">Curated readings for the modern strategist</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {books.map((book, i) => (
            <motion.a 
                href={book.link || "#"}
                target={book.link ? "_blank" : "_self"}
                rel="noopener noreferrer"
                key={book.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer block"
            >
              <div className="aspect-[2/3] bg-neutral-100 mb-6 relative overflow-hidden shadow-sm transition-shadow group-hover:shadow-md">
                 <div className="absolute inset-0 bg-neutral-200 flex items-center justify-center text-neutral-400 font-serif italic text-4xl">
                    {book.title[0]}
                 </div>
                 {book.imageUrl && (
                    <img 
                        src={book.imageUrl} 
                        alt={book.title} 
                        className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
                    />
                 )}
              </div>
              <h3 className="font-serif text-xl leading-tight mb-2 group-hover:underline decoration-1 underline-offset-4">{book.title}</h3>
              <p className="font-sans text-xs tracking-wider text-neutral-500 uppercase mb-3">{book.author}</p>
              <p className="font-serif text-neutral-600 text-sm italic">"{book.desc}"</p>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BooksPage;