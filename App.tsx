import { useEffect, useState } from 'react';
import { Home, ShoppingCart, Server, LayoutDashboard } from 'lucide-react';
import { useCart } from './lib/cart';
import { useAuth } from './lib/auth';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ServersPage from './pages/ServersPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';

export type View = 'home' | 'shop' | 'servers' | 'checkout' | 'admin';

export default function App() {
  const [view, setView] = useState<View>('home');
  const { count } = useCart();
  const { session, loading } = useAuth();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view]);

  const nav: { key: View; label: string; icon: typeof Home }[] = [
    { key: 'home', label: 'خانه', icon: Home },
    { key: 'shop', label: 'شاپ مارکت', icon: ShoppingCart },
    { key: 'servers', label: 'سرورها', icon: Server },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 border-b border-night-700/60 bg-night-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <button onClick={() => setView('home')} className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 grid place-items-center font-black text-night-950 text-lg">
              S
            </div>
            <span className="font-extrabold text-lg">
              شاپ <span className="text-emerald-400">مارکت</span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {nav.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setView(key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  view === key
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : 'text-slate-300 hover:text-white hover:bg-night-700/60'
                }`}
              >
                <Icon size={17} />
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setView('admin')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                view === 'admin'
                  ? 'bg-emerald-500/15 text-emerald-400'
                  : 'text-slate-300 hover:text-white hover:bg-night-700/60'
              }`}
            >
              <LayoutDashboard size={17} />
              <span className="hidden sm:inline">
                {session ? 'پنل مدیریت' : 'ورود مدیر'}
              </span>
            </button>
            <button
              onClick={() => setView('checkout')}
              className="relative flex items-center gap-2 px-4 py-2 rounded-xl bg-night-800 border border-night-600 text-sm font-medium hover:border-emerald-500/50 transition-colors"
            >
              <ShoppingCart size={17} />
              <span className="hidden sm:inline">سبد خرید</span>
              {count > 0 && (
                <span className="absolute -top-1.5 -left-1.5 min-w-5 h-5 px-1 grid place-items-center rounded-full bg-emerald-500 text-night-950 text-xs font-bold">
                  {count.toLocaleString('fa-IR')}
                </span>
              )}
            </button>
          </div>
        </div>

        <nav className="md:hidden flex border-t border-night-700/60">
          {nav.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setView(key)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium transition-colors ${
                view === key ? 'text-emerald-400' : 'text-slate-400'
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex-1">
        {view === 'home' && <HomePage onNavigate={setView} />}
        {view === 'shop' && <ShopPage />}
        {view === 'servers' && <ServersPage />}
        {view === 'checkout' && <CheckoutPage />}
        {view === 'admin' && (loading ? null : session ? <AdminPage /> : <LoginPage />)}
      </main>

      <footer className="border-t border-night-700/60 bg-night-900/50 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-10 grid sm:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="font-extrabold text-base mb-2">
              شاپ <span className="text-emerald-400">مارکت</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              مرجع خرید اکانت، گیفت کارت، آیتم گیمینگ و سرور با تحویل آنی و پشتیبانی ۲۴ ساعته.
            </p>
          </div>
          <div>
            <div className="font-bold mb-2">دسترسی سریع</div>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button className="hover:text-emerald-400" onClick={() => setView('shop')}>
                  شاپ مارکت
                </button>
              </li>
              <li>
                <button className="hover:text-emerald-400" onClick={() => setView('servers')}>
                  خرید سرور
                </button>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-bold mb-2">پشتیبانی</div>
            <p className="text-slate-400 leading-relaxed">
              پاسخگویی ۲۴ ساعته، ۷ روز هفته — تحویل آنی سفارش‌های دیجیتال.
            </p>
          </div>
        </div>
        <div className="border-t border-night-700/60 py-4 text-center text-xs text-slate-500">
          © ۱۴۰۵ شاپ مارکت — تمامی حقوق محفوظ است.
        </div>
      </footer>
    </div>
  );
}
