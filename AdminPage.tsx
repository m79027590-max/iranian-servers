import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ClipboardList,
  Package,
  Server,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  X,
  CheckCircle2,
  Clock,
  RefreshCw,
} from 'lucide-react';
import { supabase, toman, type Category, type Product, type ServerPlan } from '../lib/supabase';

type OrderItem = { title: string; price: number; type: string };
type Order = {
  id: string;
  customer_name: string;
  contact: string;
  items: OrderItem[];
  total: number;
  status: string;
  created_at: string;
};

type Tab = 'orders' | 'products' | 'servers';

const statusMap: Record<string, { label: string; className: string }> = {
  pending: { label: 'در انتظار', className: 'bg-amber-500/15 text-amber-400 border-amber-500/30' },
  confirmed: { label: 'تایید شده', className: 'bg-sky-500/15 text-sky-400 border-sky-500/30' },
  delivered: { label: 'تحویل شده', className: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' },
};

const emptyProduct = { title: '', description: '', price: '', old_price: '', badge: '', category_id: '' };
const emptyServer = { name: '', plan: '', location: '', cpu: '', ram: '', disk: '', price: '', badge: '' };

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [servers, setServers] = useState<ServerPlan[]>([]);
  const [loading, setLoading] = useState(true);

  const [productModal, setProductModal] = useState<typeof emptyProduct | null>(null);
  const [serverModal, setServerModal] = useState<typeof emptyServer | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const loadAll = useCallback(async () => {
    setLoading(true);
    const [o, p, c, s] = await Promise.all([
      supabase.from('orders').select('*').order('created_at', { ascending: false }),
      supabase.from('products').select('*').order('sort_order'),
      supabase.from('categories').select('*').order('sort_order'),
      supabase.from('servers').select('*').order('sort_order'),
    ]);
    setOrders((o.data as Order[]) ?? []);
    setProducts((p.data as Product[]) ?? []);
    setCategories((c.data as Category[]) ?? []);
    setServers((s.data as ServerPlan[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const stats = useMemo(
    () => ({
      pending: orders.filter((o) => o.status === 'pending').length,
      revenue: orders
        .filter((o) => o.status !== 'pending')
        .reduce((s, o) => s + o.total, 0),
    }),
    [orders]
  );

  const setOrderStatus = async (id: string, status: string) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    await supabase.from('orders').update({ status }).eq('id', id);
  };

  const deleteOrder = async (id: string) => {
    if (!confirm('این سفارش حذف شود؟')) return;
    setOrders((prev) => prev.filter((o) => o.id !== id));
    await supabase.from('orders').delete().eq('id', id);
  };

  const openProductModal = (p?: Product) => {
    setEditingId(p?.id ?? null);
    setFormError('');
    setProductModal(
      p
        ? {
            title: p.title,
            description: p.description,
            price: String(p.price),
            old_price: p.old_price ? String(p.old_price) : '',
            badge: p.badge ?? '',
            category_id: p.category_id,
          }
        : { ...emptyProduct, category_id: categories[0]?.id ?? '' }
    );
  };

  const openServerModal = (s?: ServerPlan) => {
    setEditingId(s?.id ?? null);
    setFormError('');
    setServerModal(
      s
        ? {
            name: s.name,
            plan: s.plan,
            location: s.location,
            cpu: s.cpu,
            ram: s.ram,
            disk: s.disk,
            price: String(s.price),
            badge: s.badge ?? '',
          }
        : { ...emptyServer }
    );
  };

  const saveProduct = async () => {
    if (!productModal) return;
    const price = Number(productModal.price);
    if (!productModal.title.trim() || !productModal.category_id || !price) {
      setFormError('عنوان، دسته و قیمت الزامی است.');
      return;
    }
    setSaving(true);
    const row = {
      title: productModal.title.trim(),
      description: productModal.description.trim(),
      price,
      old_price: productModal.old_price ? Number(productModal.old_price) : null,
      badge: productModal.badge.trim() || null,
      category_id: productModal.category_id,
    };
    const { error } = editingId
      ? await supabase.from('products').update(row).eq('id', editingId)
      : await supabase.from('products').insert(row);
    setSaving(false);
    if (error) {
      setFormError('ذخیره ناموفق بود.');
      return;
    }
    setProductModal(null);
    loadAll();
  };

  const saveServer = async () => {
    if (!serverModal) return;
    const price = Number(serverModal.price);
    if (!serverModal.name.trim() || !serverModal.plan.trim() || !price) {
      setFormError('نام، پلن و قیمت الزامی است.');
      return;
    }
    setSaving(true);
    const row = {
      name: serverModal.name.trim(),
      plan: serverModal.plan.trim(),
      location: serverModal.location.trim() || '—',
      cpu: serverModal.cpu.trim() || '—',
      ram: serverModal.ram.trim() || '—',
      disk: serverModal.disk.trim() || '—',
      price,
      badge: serverModal.badge.trim() || null,
    };
    const { error } = editingId
      ? await supabase.from('servers').update(row).eq('id', editingId)
      : await supabase.from('servers').insert(row);
    setSaving(false);
    if (error) {
      setFormError('ذخیره ناموفق بود.');
      return;
    }
    setServerModal(null);
    loadAll();
  };

  const removeProduct = async (id: string) => {
    if (!confirm('این محصول حذف شود؟')) return;
    setProducts((prev) => prev.filter((p) => p.id !== id));
    await supabase.from('products').delete().eq('id', id);
  };

  const removeServer = async (id: string) => {
    if (!confirm('این سرور حذف شود؟')) return;
    setServers((prev) => prev.filter((s) => s.id !== id));
    await supabase.from('servers').delete().eq('id', id);
  };

  const tabs: { key: Tab; label: string; icon: typeof Package }[] = [
    { key: 'orders', label: 'سفارش‌ها', icon: ClipboardList },
    { key: 'products', label: 'محصولات', icon: Package },
    { key: 'servers', label: 'سرورها', icon: Server },
  ];

  const inputCls =
    'w-full bg-night-900 border border-night-600 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-emerald-500/60';

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-black">پنل مدیریت</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={loadAll}
            className="p-2.5 rounded-xl bg-night-800 border border-night-600 text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
            aria-label="بازخوانی"
          >
            <RefreshCw size={17} />
          </button>
          <button
            onClick={() => supabase.auth.signOut()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-night-800 border border-night-600 text-sm text-slate-300 hover:text-red-400 hover:border-red-500/40 transition-colors"
          >
            <LogOut size={16} />
            خروج
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="rounded-2xl border border-night-600 bg-night-800/60 p-5">
          <div className="text-xs text-slate-400">سفارش‌های در انتظار</div>
          <div className="text-2xl font-black text-amber-400 mt-2">
            {stats.pending.toLocaleString('fa-IR')}
          </div>
        </div>
        <div className="rounded-2xl border border-night-600 bg-night-800/60 p-5">
          <div className="text-xs text-slate-400">درآمد تاییدشده</div>
          <div className="text-2xl font-black text-emerald-400 mt-2">{toman(stats.revenue)}</div>
        </div>
        <div className="rounded-2xl border border-night-600 bg-night-800/60 p-5">
          <div className="text-xs text-slate-400">محصولات</div>
          <div className="text-2xl font-black mt-2">{products.length.toLocaleString('fa-IR')}</div>
        </div>
        <div className="rounded-2xl border border-night-600 bg-night-800/60 p-5">
          <div className="text-xs text-slate-400">پلن‌های سرور</div>
          <div className="text-2xl font-black mt-2">{servers.length.toLocaleString('fa-IR')}</div>
        </div>
      </div>

      <div className="flex gap-2 mb-6 border-b border-night-700 pb-px">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-medium border-b-2 -mb-px transition-colors ${
              tab === key
                ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="h-64 rounded-2xl bg-night-800/60 animate-pulse" />
      ) : (
        <>
          {tab === 'orders' && (
            <div className="space-y-3">
              {orders.length === 0 && (
                <div className="text-center py-16 text-slate-400">هنوز سفارشی ثبت نشده است.</div>
              )}
              {orders.map((o) => (
                <div key={o.id} className="rounded-2xl border border-night-600 bg-night-800/60 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="font-bold">{o.customer_name}</div>
                      <div className="text-xs text-slate-400 mt-1" dir="auto">
                        {o.contact}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {(['pending', 'confirmed', 'delivered'] as const).map((st) => (
                        <button
                          key={st}
                          onClick={() => setOrderStatus(o.id, st)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                            o.status === st
                              ? statusMap[st].className
                              : 'border-night-600 text-slate-500 hover:text-slate-300'
                          }`}
                        >
                          {statusMap[st].label}
                        </button>
                      ))}
                      <button
                        onClick={() => deleteOrder(o.id)}
                        className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10"
                        aria-label="حذف"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                  <ul className="mt-3 space-y-1 text-sm text-slate-300">
                    {o.items.map((it, i) => (
                      <li key={i} className="flex justify-between gap-4">
                        <span>{it.title}</span>
                        <span className="text-slate-400">{toman(it.price)} تومان</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 pt-3 border-t border-night-700 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock size={13} />
                      {new Date(o.created_at).toLocaleDateString('fa-IR')}
                    </span>
                    <span className="font-bold text-emerald-400">{toman(o.total)} تومان</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'products' && (
            <>
              <button
                onClick={() => openProductModal()}
                className="flex items-center gap-2 mb-5 px-4 py-2.5 rounded-xl bg-emerald-500 text-night-950 text-sm font-bold hover:bg-emerald-400"
              >
                <Plus size={16} />
                محصول جدید
              </button>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-2xl border border-night-600 bg-night-800/60 p-5 flex flex-col"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-sm leading-relaxed">{p.title}</h3>
                      {p.badge && (
                        <span className="shrink-0 px-2 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-400 text-[11px]">
                          {p.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-emerald-400 font-bold text-sm mt-3">{toman(p.price)} تومان</div>
                    <div className="text-xs text-slate-500 mt-1">
                      {categories.find((c) => c.id === p.category_id)?.name ?? '—'}
                    </div>
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => openProductModal(p)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-night-700 text-xs font-medium hover:bg-night-600"
                      >
                        <Pencil size={13} /> ویرایش
                      </button>
                      <button
                        onClick={() => removeProduct(p.id)}
                        className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10"
                        aria-label="حذف"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'servers' && (
            <>
              <button
                onClick={() => openServerModal()}
                className="flex items-center gap-2 mb-5 px-4 py-2.5 rounded-xl bg-emerald-500 text-night-950 text-sm font-bold hover:bg-emerald-400"
              >
                <Plus size={16} />
                پلن سرور جدید
              </button>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {servers.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-2xl border border-night-600 bg-night-800/60 p-5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-sm">
                        {s.name} — {s.plan}
                      </h3>
                      {s.badge && (
                        <span className="shrink-0 px-2 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-400 text-[11px]">
                          {s.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 mt-2">
                      {s.cpu} — {s.ram} — {s.disk}
                    </div>
                    <div className="text-emerald-400 font-bold text-sm mt-2">
                      {toman(s.price)} تومان / ماه
                    </div>
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => openServerModal(s)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-night-700 text-xs font-medium hover:bg-night-600"
                      >
                        <Pencil size={13} /> ویرایش
                      </button>
                      <button
                        onClick={() => removeServer(s.id)}
                        className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10"
                        aria-label="حذف"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}

      {/* Product modal */}
      {productModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm grid place-items-center p-4">
          <div className="w-full max-w-lg rounded-3xl border border-night-600 bg-night-800 p-7 animate-fade-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-black text-lg">
                {editingId ? 'ویرایش محصول' : 'محصول جدید'}
              </h2>
              <button
                onClick={() => setProductModal(null)}
                className="p-2 text-slate-400 hover:text-white"
                aria-label="بستن"
              >
                <X size={18} />
              </button>
            </div>
            <div className="space-y-3">
              <select
                value={productModal.category_id}
                onChange={(e) => setProductModal({ ...productModal, category_id: e.target.value })}
                className={inputCls}
              >
                <option value="">انتخاب دسته...</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <input
                value={productModal.title}
                onChange={(e) => setProductModal({ ...productModal, title: e.target.value })}
                placeholder="عنوان محصول"
                className={inputCls}
              />
              <textarea
                value={productModal.description}
                onChange={(e) => setProductModal({ ...productModal, description: e.target.value })}
                placeholder="توضیحات"
                rows={3}
                className={inputCls}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  dir="ltr"
                  value={productModal.price}
                  onChange={(e) => setProductModal({ ...productModal, price: e.target.value })}
                  placeholder="قیمت (تومان)"
                  className={`${inputCls} text-left`}
                />
                <input
                  dir="ltr"
                  value={productModal.old_price}
                  onChange={(e) => setProductModal({ ...productModal, old_price: e.target.value })}
                  placeholder="قیمت قبل از تخفیف"
                  className={`${inputCls} text-left`}
                />
              </div>
              <input
                value={productModal.badge}
                onChange={(e) => setProductModal({ ...productModal, badge: e.target.value })}
                placeholder="برچسب (مثلا پرفروش)"
                className={inputCls}
              />
              {formError && <p className="text-xs text-red-400">{formError}</p>}
              <button
                onClick={saveProduct}
                disabled={saving}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 text-night-950 font-bold hover:bg-emerald-400 disabled:opacity-60"
              >
                <CheckCircle2 size={17} />
                {saving ? 'در حال ذخیره...' : 'ذخیره'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Server modal */}
      {serverModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm grid place-items-center p-4">
          <div className="w-full max-w-lg rounded-3xl border border-night-600 bg-night-800 p-7 animate-fade-up max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-black text-lg">
                {editingId ? 'ویرایش سرور' : 'پلن سرور جدید'}
              </h2>
              <button
                onClick={() => setServerModal(null)}
                className="p-2 text-slate-400 hover:text-white"
                aria-label="بستن"
              >
                <X size={18} />
              </button>
            </div>
            <div className="space-y-3">
              <input
                value={serverModal.name}
                onChange={(e) => setServerModal({ ...serverModal, name: e.target.value })}
                placeholder="نام (مثلا سرور مجازی آلمان)"
                className={inputCls}
              />
              <input
                value={serverModal.plan}
                onChange={(e) => setServerModal({ ...serverModal, plan: e.target.value })}
                placeholder="پلن (مثلا VPS 4GB)"
                className={inputCls}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  value={serverModal.cpu}
                  onChange={(e) => setServerModal({ ...serverModal, cpu: e.target.value })}
                  placeholder="پردازنده"
                  className={inputCls}
                />
                <input
                  value={serverModal.ram}
                  onChange={(e) => setServerModal({ ...serverModal, ram: e.target.value })}
                  placeholder="رم"
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  value={serverModal.disk}
                  onChange={(e) => setServerModal({ ...serverModal, disk: e.target.value })}
                  placeholder="فضای دیسک"
                  className={inputCls}
                />
                <input
                  value={serverModal.location}
                  onChange={(e) => setServerModal({ ...serverModal, location: e.target.value })}
                  placeholder="لوکیشن"
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  dir="ltr"
                  value={serverModal.price}
                  onChange={(e) => setServerModal({ ...serverModal, price: e.target.value })}
                  placeholder="قیمت ماهانه (تومان)"
                  className={`${inputCls} text-left`}
                />
                <input
                  value={serverModal.badge}
                  onChange={(e) => setServerModal({ ...serverModal, badge: e.target.value })}
                  placeholder="برچسب"
                  className={inputCls}
                />
              </div>
              {formError && <p className="text-xs text-red-400">{formError}</p>}
              <button
                onClick={saveServer}
                disabled={saving}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 text-night-950 font-bold hover:bg-emerald-400 disabled:opacity-60"
              >
                <CheckCircle2 size={17} />
                {saving ? 'در حال ذخیره...' : 'ذخیره'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
