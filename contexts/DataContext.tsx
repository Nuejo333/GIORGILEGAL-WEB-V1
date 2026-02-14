import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../src/lib/supabase';
import { BookItem, PodcastItem, ArticleItem } from '../types';

interface DataContextType {
  books: BookItem[];
  podcasts: PodcastItem[];
  articles: ArticleItem[];
  addBook: (item: Omit<BookItem, 'id'>) => Promise<void>;
  removeBook: (id: string) => Promise<void>;
  addPodcast: (item: Omit<PodcastItem, 'id'>) => Promise<void>;
  removePodcast: (id: string) => Promise<void>;
  addArticle: (item: Omit<ArticleItem, 'id'>) => Promise<void>;
  removeArticle: (id: string) => Promise<void>;
  loading: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [books, setBooks] = useState<BookItem[]>([]);
  const [podcasts, setPodcasts] = useState<PodcastItem[]>([]);
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);

    const { data: booksData } = await supabase.from('books').select('*').order('created_at', { ascending: false });
    if (booksData) setBooks(booksData);

    const { data: podcastsData } = await supabase.from('podcasts').select('*').order('created_at', { ascending: false });
    if (podcastsData) setPodcasts(podcastsData);

    const { data: articlesData } = await supabase.from('articles').select('*').order('created_at', { ascending: false });
    if (articlesData) setArticles(articlesData);

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addBook = async (item: Omit<BookItem, 'id'>) => {
    const { error } = await supabase.from('books').insert([item]);
    if (!error) fetchData();
  };

  const removeBook = async (id: string) => {
    const { error } = await supabase.from('books').delete().eq('id', id);
    if (!error) fetchData();
  };

  const addPodcast = async (item: Omit<PodcastItem, 'id'>) => {
    const { error } = await supabase.from('podcasts').insert([item]);
    if (!error) fetchData();
  };

  const removePodcast = async (id: string) => {
    const { error } = await supabase.from('podcasts').delete().eq('id', id);
    if (!error) fetchData();
  };

  const addArticle = async (item: Omit<ArticleItem, 'id'>) => {
    const { error } = await supabase.from('articles').insert([item]);
    if (!error) fetchData();
  };

  const removeArticle = async (id: string) => {
    const { error } = await supabase.from('articles').delete().eq('id', id);
    if (!error) fetchData();
  };

  return (
    <DataContext.Provider value={{
      books, podcasts, articles,
      addBook, removeBook,
      addPodcast, removePodcast,
      addArticle, removeArticle,
      loading
    }}>
      {children}
    </DataContext.Provider>
  );
};



export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
