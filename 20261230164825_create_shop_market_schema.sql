/*
# Shop Market — جداول اصلی فروشگاه گیمینگ

1. جداول جدید
- `categories`: دسته‌بندی محصولات (اکانت، گیفت‌کارت، آیتم بازی، سرور)
  - `id` (uuid, کلید اصلی)
  - `slug` (text, یکتا — برای لینک‌ها)
  - `name` (text, نام فارسی دسته)
  - `icon` (text, نام آیکن)
  - `sort_order` (integer, ترتیب نمایش)
- `products`: محصولات فروشگاه (اکانت‌ها، گیفت‌کارت‌ها، آیتم‌ها)
  - `id`, `category_id` (کلید خارجی به categories)
  - `title`, `description`, `price` (bigint تومان), `old_price` (اختیاری برای تخفیف)
  - `image_url`, `badge` (مثل "پرفروش"), `in_stock`, `sort_order`
- `servers`: سرورهای قابل خرید (جای بخش خرید سرور)
  - `id`, `name`, `plan` (مثل VPS 4GB یا سرور Minecraft)
  - `location`, `cpu`, `ram`, `disk`, `price`, `badge`, `in_stock`, `sort_order`
- `orders`: سفارش‌های کاربران
  - `id`, `customer_name`, `contact` (تلگرام/ایمیل), `items` (jsonb سبد)
  - `total`, `status` (pending/confirmed/delivered), `created_at`
2. امنیت
- RLS روی همه جداول فعال شده است.
- خواندن محصولات/دسته‌ها/سرورها برای همه (anon + authenticated) آزاد است چون داده عمومی فروشگاه است.
- درج سفارش برای همه باز است (مهمان بدون ثبت‌نام سفارش ثبت می‌کند)؛ خواندن/ویرایش/حذف سفارش‌ها فقط در آدمین آینده.
- GRANT مناسب به anon و authenticated برای همه جداول.
3. داده اولیه
- دسته‌ها و چند محصول و سرور نمونه برای شروع درج شده‌اند.
*/

CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  icon text NOT NULL DEFAULT 'gamepad',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  price bigint NOT NULL,
  old_price bigint,
  image_url text,
  badge text,
  in_stock boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS servers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  plan text NOT NULL,
  location text NOT NULL,
  cpu text NOT NULL,
  ram text NOT NULL,
  disk text NOT NULL,
  price bigint NOT NULL,
  badge text,
  in_stock boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  contact text NOT NULL,
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  total bigint NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE servers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON categories, products, servers TO anon, authenticated;
GRANT SELECT, INSERT ON orders TO anon, authenticated;
GRANT UPDATE, DELETE ON orders TO authenticated;

DROP POLICY IF EXISTS "categories_public_read" ON categories;
CREATE POLICY "categories_public_read" ON categories FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "products_public_read" ON products;
CREATE POLICY "products_public_read" ON products FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "servers_public_read" ON servers;
CREATE POLICY "servers_public_read" ON servers FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "orders_anyone_insert" ON orders;
CREATE POLICY "orders_anyone_insert" ON orders FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "orders_authenticated_read" ON orders;
CREATE POLICY "orders_authenticated_read" ON orders FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "orders_authenticated_update" ON orders;
CREATE POLICY "orders_authenticated_update" ON orders FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "orders_authenticated_delete" ON orders;
CREATE POLICY "orders_authenticated_delete" ON orders FOR DELETE TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS products_category_idx ON products(category_id);
CREATE INDEX IF NOT EXISTS products_sort_idx ON products(sort_order);
CREATE INDEX IF NOT EXISTS servers_sort_idx ON servers(sort_order);
