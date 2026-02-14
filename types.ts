export interface PactaItem {
  id: string;
  letter: string;
  title: string;
  description: string;
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  desc: string;
  link?: string;
  imageUrl?: string;
}

export interface PodcastItem {
  id: string;
  title: string;
  episode: string;
  duration: string;
  link?: string;
  imageUrl?: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  link?: string;
  imageUrl?: string;
}

export interface GridItem {
  category: string;
  items: string[];
}