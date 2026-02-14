import React from 'react';
import { Trash2 } from 'lucide-react';
import { BookItem, PodcastItem, ArticleItem } from '../../types';

interface ContentManagerProps {
    activeTab: 'books' | 'podcasts' | 'blog';
    books: BookItem[];
    podcasts: PodcastItem[];
    articles: ArticleItem[];
    removeBook: (id: string) => Promise<void>;
    removePodcast: (id: string) => Promise<void>;
    removeArticle: (id: string) => Promise<void>;
}

const ContentManager: React.FC<ContentManagerProps> = ({
    activeTab,
    books,
    podcasts,
    articles,
    removeBook,
    removePodcast,
    removeArticle
}) => {
    return (
        <div className="space-y-4">
            <h3 className="font-serif text-xl mb-6 text-neutral-400 italic">Existing Content</h3>

            {activeTab === 'books' && books.map(book => (
                <div key={book.id} className="flex justify-between items-center p-4 border border-neutral-200 bg-white hover:border-black transition-colors group">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-16 bg-neutral-100 overflow-hidden hidden md:flex items-center justify-center">
                            {book.imageUrl ? (
                                <img src={book.imageUrl} className="w-full h-full object-cover" alt={book.title} />
                            ) : (
                                <span className="font-serif text-xl italic text-neutral-300">{book.title.charAt(0)}</span>
                            )}
                        </div>
                        <div>
                            <div className="font-serif text-lg">{book.title}</div>
                            <div className="text-neutral-500 text-sm">{book.author}</div>
                        </div>
                    </div>
                    <button onClick={() => removeBook(book.id)} className="p-2 text-neutral-400 hover:text-red-500"><Trash2 className="w-5 h-5" /></button>
                </div>
            ))}

            {activeTab === 'podcasts' && podcasts.map(pod => (
                <div key={pod.id} className="flex justify-between items-center p-4 border border-neutral-200 bg-white hover:border-black transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-neutral-100 overflow-hidden hidden md:flex rounded-full items-center justify-center">
                            {pod.imageUrl ? (
                                <img src={pod.imageUrl} className="w-full h-full object-cover" alt={pod.title} />
                            ) : (
                                <span className="font-serif text-lg italic text-neutral-300">{pod.title.charAt(0)}</span>
                            )}
                        </div>
                        <div>
                            <div className="font-serif text-lg">{pod.title}</div>
                            <div className="text-neutral-500 text-sm">{pod.episode}</div>
                        </div>
                    </div>
                    <button onClick={() => removePodcast(pod.id)} className="p-2 text-neutral-400 hover:text-red-500"><Trash2 className="w-5 h-5" /></button>
                </div>
            ))}

            {activeTab === 'blog' && articles.map(art => (
                <div key={art.id} className="flex justify-between items-center p-4 border border-neutral-200 bg-white hover:border-black transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-12 bg-neutral-100 overflow-hidden hidden md:flex items-center justify-center">
                            {art.imageUrl ? (
                                <img src={art.imageUrl} className="w-full h-full object-cover" alt={art.title} />
                            ) : (
                                <span className="font-serif text-xl italic text-neutral-300">{art.title.charAt(0)}</span>
                            )}
                        </div>
                        <div>
                            <div className="font-serif text-lg">{art.title}</div>
                            <div className="text-neutral-500 text-sm">{art.date} - {art.category}</div>
                        </div>
                    </div>
                    <button onClick={() => removeArticle(art.id)} className="p-2 text-neutral-400 hover:text-red-500"><Trash2 className="w-5 h-5" /></button>
                </div>
            ))}
        </div>
    );
};

export default ContentManager;
