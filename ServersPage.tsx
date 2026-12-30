import { useEffect, useState } from 'react';
import { Plus, Check, Cpu, MemoryStick, HardDrive, MapPin, Server } from 'lucide-react';
import { supabase, toman, type ServerPlan } from '../lib/supabase';
import { useCart } from '../lib/cart';

export default function ServersPage() {
  const [servers, setServers] = useState<ServerPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [added, setAdded] = useState<string | null>(null);
  const { add } = useCart();

  useEffect(() => {
    (async () => {
      const { data, error: err } = await supabase.from('servers').select('*').order('sort_order');
      if (err) setError('خطا در بارگذاری سرورها. دوباره تلاش کنید.');
      else setServers(data ?? []);
      setLoading(false);
    })();
  }, []);

  const handleAdd = (s: ServerPlan) => {
    add({ id: `server-${s.id}`, type: 'server', title: `${s.name} — ${s.plan}`, price: s.price });
    setAdded(s.id);
    setTimeout(() => setAdded(null), 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-black">سرورها</h1>
        <p className="text-slate-400 mt-2 text-sm">
          سرور مجازی و سرور گیم با آپتایم بالا و تحویل سریع
        </p>
      </div>

      {loading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-72 rounded-2xl bg-night-800/60 animate-pulse" />
          ))}
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 text-red-300 p-6 text-sm">
          {error}
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {servers.map((s) => (
          <div
            key={s.id}
            className="card-glow rounded-2xl border border-night-600 bg-night-800/60 p-6 flex flex-col"
          >
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/30 grid place-items-center">
                  <Server className="text-emerald-400" size={20} />
                </div>
                <div>
                  <div className="font-bold">{s.name}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{s.plan}</div>
                </div>
              </div>
              {s.badge && (
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-night-950 text-[11px] font-bold">
                  {s.badge}
                </span>
              )}
            </div>

            <ul className="space-y-2.5 text-sm text-slate-300 flex-1">
              <li className="flex items-center gap-2.5">
                <Cpu size={16} className="text-emerald-400/80" />
                {s.cpu}
              </li>
              <li className="flex items-center gap-2.5">
                <MemoryStick size={16} className="text-emerald-400/80" />
                رم {s.ram}
              </li>
              <li className="flex items-center gap-2.5">
                <HardDrive size={16} className="text-emerald-400/80" />
                {s.disk}
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <MapPin size={16} className="text-emerald-400/80" />
                {s.location}
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t border-night-600 flex items-end justify-between gap-3">
              <div className="font-black text-emerald-400">
                {toman(s.price)}{' '}
                <span className="text-xs font-normal text-slate-400">تومان / ماه</span>
              </div>
              <button
                onClick={() => handleAdd(s)}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  added === s.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-500 text-night-950 hover:bg-emerald-400'
                }`}
              >
                {added === s.id ? <Check size={16} /> : <Plus size={16} />}
                {added === s.id ? 'افزوده شد' : 'سفارش'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
