// DB-compatible types used by store components
// These match the shape returned by Prisma queries

export interface StoreProduct {
  id: string;
  name: string;
  description: string | null;
  price: number;
  originalPrice: number | null;
  badge: string | null;
  badgeColor: string | null;
  ribbonText: string | null;
  categoryId: string;
  category: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    image: string | null;
  };
  images: { id: string; url: string; order: number }[];
}

export interface StoreCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  _count: { products: number };
}

export interface StoreNotice {
  id: string;
  title: string;
  content: string;
  tag: string | null;
  tagColor: string | null;
  createdAt: Date;
}

export interface StoreReview {
  id: string;
  stars: number;
  text: string;
  author: string;
  productName: string | null;
  createdAt: Date;
}

export interface StoreEvent {
  id: string;
  title: string;
  desc: string | null;
  period: string | null;
  badge: string | null;
  image: string | null;
  detail: string | null;
  createdAt: Date;
}
