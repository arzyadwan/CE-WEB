export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: {
    name: string;
    avatarUrl: string;
  };
  thumbnailUrl: string;
  viewCount: number;
  publishedAt: string;
  tags: string[];
};

export type Coin = {
  id: string;
  name: string;
  symbol: string;
  price: number;
  marketCap: number;
  change24h: number;
};

export type TickerData = {
  name: string;
  price: number;
  change: number;
};

export type Mover = {
  name: string;
  symbol: string;
  price: number;
  change: number;
};
