import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export type Category = {
  id: string;
  slug: string;
  name: string;
  icon: string;
};

export type Product = {
  id: string;
  category_id: string;
  title: string;
  description: string;
  price: number;
  old_price: number | null;
  image_url: string | null;
  badge: string | null;
  in_stock: boolean;
};

export type ServerPlan = {
  id: string;
  name: string;
  plan: string;
  location: string;
  cpu: string;
  ram: string;
  disk: string;
  price: number;
  badge: string | null;
  in_stock: boolean;
};

export type CartItem = {
  id: string;
  type: 'product' | 'server';
  title: string;
  price: number;
};

export function toman(n: number): string {
  return n.toLocaleString('fa-IR');
}
