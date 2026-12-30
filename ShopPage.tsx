import { useEffect, useMemo, useState } from 'react';
import { Plus, Check, Search, PackageX } from 'lucide-react';
import { supabase, toman, type Product, type Category } from '../lib/supabase';
import { useCart } from '../lib/cart';

export default function ShopPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [active, setActive] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [added, setAdded] = useState<string | null>(null);
  const { add } = useCart();

  useEffect(() => {
    (async () => {
      const [catRes, prodRes] = await Promise.all([
        supabase.from('categories').select('*').order('sort_order'),
        supabase.from('products').select('*').order('sort_order'),
      ]);
      if (catRes.error || prodRes.error) {
        setError('خطا در بارگذاری محصولات. دوباره تلاش کنید.');
      } else {
        setCategories(catRes.data ?? []);
        setProducts(prodRes.data ?? []);
      }
      setLoading(false);
    })();
  }, []);

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (active === 'all' || p.category_id === active) &&
          (!query || p.title.includes(query) || p.description.includes(query))
      ),
    [products, active, query]
  );

  const handleAdd = (p: Product) => {
    add({ id: `product-${p.id}`, type: 'product', title: p.title, price: p.price });
    setAdded(p.id);
    setTimeout(() => setAdded(null), 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black">شاپ مارکت</h1>
          <p className="text-slate-400 mt-2 text-sm">
            اکانت، گیفت کارت و آیتم گیمینگ با تحویل آنی
          </p>
        </div>
        <div className="relative md:w-72">
          <Search size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در محصولات..."
            className="w-full bg-night-800 border border-night-600 rounded-xl py-2.5 pr-10 pl-4 text-sm outline-none focus:border-emerald-500/60 transition-colors"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 [-ms-overflow-style:none] [scrollbar-width:none]">
        {[
          { id: 'all', name: 'همه' },
          ...categories,
        ].map((c) => (
          <button
            key={c.id}
            onClick={() => setActive(c.id)}
            className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${
              active === c.id
                ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-400'
                : 'bg-night-800 border-night-600 text-slate-300 hover:border-slate-500'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {loading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 rounded-2xl bg-night-800/60 animate-pulse" />
          ))}
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 text-red-300 p-6 text-sm">
          {error}
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="text-center py-20 text-slate-400">
          <PackageX className="mx-auto mb-4 text-slate-600" size={44} />
          محصولی یافت نشد.
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="card-glow group rounded-2xl border border-night-600 bg-night-800/60 overflow-hidden flex flex-col"
          >
            <div className="relative h-36 bg-gradient-to-br from-night-700 to-night-800 grid place-items-center">
              <span className="text-5xl font-black text-emerald-500/20 select-none">
                {p.title.slice(0, 2)}
              </span>
              {p.badge && (
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-emerald-500 text-night-950 text-[11px] font-bold">
                  {p.badge}
                </span>
              )}
              {p.old_price && (
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-red-500/90 text-white text-[11px] font-bold">
                  ٪{Math.round((1 - p.price / p.old_price) * 100).toLocaleString('fa-IR')} تخفیف
                </span>
              )}
            </div>
            <div className="p-5 flex flex-col flex-1">
              <h3 className="font-bold leading-relaxed">{p.title}</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed flex-1">{p.description}</p>
              <div className="mt-4 flex items-end justify-between gap-3">
                <div>
                  {p.old_price && (
                    <div className="text-xs text-slate-500 line-through">{toman(p.old_price)}</div>
                  )}
                  <div className="font-black text-emerald-400">
                    {toman(p.price)} <span className="text-xs font-normal text-slate-400">تومان</span>
                  </div>
                </div>
                <button
                  onClick={() => handleAdd(p)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    added === p.id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-500 text-night-950 hover:bg-emerald-400'
                  }`}
                >
                  {added === p.id ? <Check size={16} /> : <Plus size={16} />}
                  {added === p.id ? 'افزوده شد' : 'افزودن'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
