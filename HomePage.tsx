import { Gamepad2, Gift, Zap, ShieldCheck, Clock, Headset, Server, ShoppingCart } from 'lucide-react';
import type { View } from '../App';

interface Props {
  onNavigate: (v: View) => void;
}

export default function HomePage({ onNavigate }: Props) {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 pt-16 pb-20 text-center">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
              <Zap size={14} />
              تحویل آنی، ۲۴ ساعته
            </span>
            <h1 className="mt-6 text-4xl md:text-6xl font-black leading-[1.2]">
              مرجع خرید گیمینگ و <span className="text-emerald-400">سرور</span>
            </h1>
            <p className="mt-5 text-slate-400 max-w-2xl mx-auto leading-relaxed">
              اکانت، گیفت کارت، آیتم بازی و سرور پرسرعت — همه چیز در یک مارکت، با قیمت مناسب و
              پشتیبانی واقعی.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => onNavigate('shop')}
                className="flex items-center gap-2 px-7 py-3 rounded-xl bg-emerald-500 text-night-950 font-bold hover:bg-emerald-400 transition-colors"
              >
                <ShoppingCart size={18} />
                ورود به شاپ مارکت
              </button>
              <button
                onClick={() => onNavigate('servers')}
                className="flex items-center gap-2 px-7 py-3 rounded-xl bg-night-800 border border-night-600 font-bold hover:border-emerald-500/50 transition-colors"
              >
                <Server size={18} />
                خرید سرور
              </button>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { icon: Gamepad2, title: 'اکانت گیمینگ', desc: 'استیم، والورانت، CODM' },
              { icon: Gift, title: 'گیفت کارت', desc: 'استیم، PSN، گوگل پلی' },
              { icon: Zap, title: 'آیتم و اسکین', desc: 'وی باکس، سی پی، یوسی' },
              { icon: Server, title: 'سرور گیم و VPS', desc: 'آلمان، آمریکا، ایران' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="card-glow rounded-2xl border border-night-600 bg-night-800/60 p-5 text-right animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <Icon className="text-emerald-400 mb-3" size={26} />
                <div className="font-bold text-sm">{title}</div>
                <div className="text-xs text-slate-400 mt-1">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid sm:grid-cols-3 gap-5">
          {[
            { icon: ShieldCheck, title: 'ضمانت اصالت', desc: 'تمام محصولات با تضمین و تست قبل از تحویل' },
            { icon: Clock, title: 'تحویل آنی', desc: 'سفارش‌های دیجیتال در کمتر از ۱۰ دقیقه' },
            { icon: Headset, title: 'پشتیبانی ۲۴ ساعته', desc: 'همیشه پاسخگو، حتی نیمه‌شب' },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex gap-4 items-start rounded-2xl border border-night-600 bg-night-800/40 p-6"
            >
              <div className="w-11 h-11 shrink-0 rounded-xl bg-emerald-500/10 border border-emerald-500/30 grid place-items-center">
                <Icon className="text-emerald-400" size={20} />
              </div>
              <div>
                <div className="font-bold">{title}</div>
                <p className="text-sm text-slate-400 mt-1 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-l from-emerald-600/15 via-night-800 to-night-800 p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-black">همین حالا سفارش بده</h2>
          <p className="text-slate-400 mt-3">از تخفیف‌های امروز شاپ مارکت غافل نشو.</p>
          <button
            onClick={() => onNavigate('shop')}
            className="mt-6 px-8 py-3 rounded-xl bg-emerald-500 text-night-950 font-bold hover:bg-emerald-400 transition-colors"
          >
            شروع خرید
          </button>
        </div>
      </section>
    </div>
  );
}
