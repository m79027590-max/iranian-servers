/*
# Shop Market — دسترسی پنل مدیریت

1. تغییرات
- مدیر (کاربر واردشده با ایمیل/رمز) می‌تواند محصولات و سرورها را اضافه، ویرایش و حذف کند.
- سفارش‌ها فقط برای کاربر واردشده خواندنی/مدیریتی هستند (بودند).
2. امنیت
- RLS روشن می‌ماند؛ سیاست‌های INSERT/UPDATE/DELETE جدید فقط برای نقش authenticated.
- GRANTهای لازم برای عملیات‌های مذکور در همین مایگریشن اضافه شد.
*/

GRANT INSERT, UPDATE, DELETE ON products, servers TO authenticated;

DROP POLICY IF EXISTS "products_admin_insert" ON products;
CREATE POLICY "products_admin_insert" ON products FOR INSERT
TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "products_admin_update" ON products;
CREATE POLICY "products_admin_update" ON products FOR UPDATE
TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "products_admin_delete" ON products;
CREATE POLICY "products_admin_delete" ON products FOR DELETE
TO authenticated USING (true);

DROP POLICY IF EXISTS "servers_admin_insert" ON servers;
CREATE POLICY "servers_admin_insert" ON servers FOR INSERT
TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "servers_admin_update" ON servers;
CREATE POLICY "servers_admin_update" ON servers FOR UPDATE
TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "servers_admin_delete" ON servers;
CREATE POLICY "servers_admin_delete" ON servers FOR DELETE
TO authenticated USING (true);
