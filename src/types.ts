export type Category = {
  id: number;
  slug: string;
  name: string;
  description: string;
  showOnHome: boolean;
};

export type Site = {
  id: number;
  slug: string;
  name: string;
  url: string;
  summary: string;
  description: string;
  category: string[];
  tags: string[];
  logo: string;
  screenshots: string[];
  featured: boolean;
  score: number;
  metrics: {
    popularity: number;
    usability: number;
    freshness: number;
  };
  addedAt: string;
};

export type Ranking = {
  slug: string;
  title: string;
  description: string;
  order: number;
  featured: boolean;
  criteria: string[];
  items: {
    site: string;
    rank: number;
  }[];
};
