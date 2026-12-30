import { useState } from 'react';
import { Trash2, ShoppingCart, Send, CheckCircle2 } from 'lucide-react';
import { supabase, toman } from '../lib/supabase';
import { useCart } from '../lib/cart';

export default function CheckoutPage() {
  const { items, remove, clear, total } = useCart();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const submit = async () => {
    if (!name.trim() || !contact.trim()) {
      setError('لطفا نام و راه ارتباطی خود را وارد کنید.');
      return;
    }
    setSubmitting(true);
    setError('');
    const { error: err } = await supabase.from('orders').insert({
      customer_name: name.trim(),
      contact: contact.trim(),
      items: items.map((i) => ({ title: i.title, price: i.price, type: i.type })),
      total,
    });
    if (err) {
      setError('ثبت سفارش ناموفق بود. دوباره تلاش کنید.');
    } else {
      setDone(true);
      clear();
    }
    setSubmitting(false);
  };

  if (done) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center animate-fade-up">
        <CheckCircle2 className="mx-auto text-emerald-400 mb-5" size={64} />
        <h1 className="text-2xl font-black">سفارش شما ثبت شد!</h1>
        <p className="text-slate-400 mt-3 leading-relaxed">
          کارشناسان ما به‌زودی از طریق راه ارتباطی که وارد کردید با شما تماس می‌گیرند.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-black mb-8">سبد خرید</h1>

      {items.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <ShoppingCart className="mx-auto mb-4 text-slate-600" size={48} />
          سبد خرید شما خالی است.
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6 items-start">
          <div className="md:col-span-2 space-y-3">
            {items.map((i) => (
              <div
                key={i.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-night-600 bg-night-800/60 p-4"
              >
                <div>
                  <div className="font-bold text-sm">{i.title}</div>
                  <div className="text-emerald-400 text-sm mt-1 font-bold">
                    {toman(i.price)} تومان
                  </div>
                </div>
                <button
                  onClick={() => remove(i.id)}
                  className="p-2.5 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                  aria-label="حذف"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-night-600 bg-night-800/60 p-6 space-y-4 md:sticky md:top-24">
            <div className="flex items-center justify-between font-bold">
              <span>جمع کل</span>
              <span className="text-emerald-400">
                {toman(total)} <span className="text-xs text-slate-400 font-normal">تومان</span>
              </span>
            </div>
            <div className="space-y-3">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="نام شما"
                className="w-full bg-night-900 border border-night-600 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-emerald-500/60"
              />
              <input
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="تلگرام / ایمیل"
                className="w-full bg-night-900 border border-night-600 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-emerald-500/60"
              />
            </div>
            {error && <p className="text-xs text-red-400">{error}</p>}
            <button
              onClick={submit}
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 text-night-950 font-bold hover:bg-emerald-400 transition-colors disabled:opacity-60"
            >
              <Send size={16} />
              {submitting ? 'در حال ثبت...' : 'ثبت سفارش'}
            </button>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              پس از ثبت سفارش، برای پرداخت و تحویل با شما تماس می‌گیریم.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
