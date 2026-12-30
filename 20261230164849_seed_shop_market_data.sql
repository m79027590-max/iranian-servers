/*
# Shop Market — داده اولیه فروشگاه

1. جداول
- درج دسته‌های اصلی: گیفت‌کارت، اکانت گیمینگ، آیتم بازی، سرور
- درج چند محصول نمونه در هر دسته
- درج چند پلن سرور نمونه (VPS آلمان/آمریکا/ایران، سرور ماینکرافت، سرور دیسکورد)
2. نکات
- درج‌ها با NOT EXISTS شرطی هستند تا در اجرای مجدد تکراری نشوند.
*/

INSERT INTO categories (slug, name, icon, sort_order)
SELECT 'gift-cards', 'گیفت کارت', 'gift', 1
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE slug = 'gift-cards');

INSERT INTO categories (slug, name, icon, sort_order)
SELECT 'accounts', 'اکانت گیمینگ', 'user', 2
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE slug = 'accounts');

INSERT INTO categories (slug, name, icon, sort_order)
SELECT 'game-items', 'آیتم و اسکین', 'swords', 3
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE slug = 'game-items');

INSERT INTO categories (slug, name, icon, sort_order)
SELECT 'subscriptions', 'اشتراک‌ها', 'play', 4
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE slug = 'subscriptions');

INSERT INTO products (category_id, title, description, price, old_price, badge, sort_order)
SELECT c.id, v.title, v.description, v.price, v.old_price, v.badge, v.sort_order
FROM (VALUES
  ('gift-cards', 'گیفت کارت استیم ۱۰ دلاری', 'کد شارژ کیف پول استیم، تحویل آنی پس از پرداخت، ریجن آمریکا', 890000, 950000, 'پرفروش', 1),
  ('gift-cards', 'گیفت کارت پلی استیشن ۲۵ دلاری', 'شارژ کیف پول PSN ریجن آمریکا و اروپا، تحویل فوری', 1950000, NULL, NULL, 2),
  ('gift-cards', 'گیفت کارت گوگل پلی ۱۵ دلاری', 'شارژ حساب گوگل پلی، مناسب خرید سی‌پی و یوسی', 1150000, 1290000, 'تخفیف', 3),
  ('accounts', 'اکانت استیم ۳۰+ بازی', 'اکانت اورجینال با بیش از ۳۰ بازی نصب‌شده، تضمین دائمی', 2450000, 2900000, 'ویژه', 1),
  ('accounts', 'اکانت Valorant رادیانت', 'اکانت والورانت با رنک رادیانت، دسترسی کامل ایمیل', 4900000, NULL, 'لاکچری', 2),
  ('accounts', 'اکانت کالاف دیوتی موبایل', 'اکانت CODM با لجند و اسکین‌های متعدد، تحویل فوری', 3200000, NULL, NULL, 3),
  ('game-items', '۵۰۰۰ وی باکس فورتنایت', 'وی باکس مستقیم روی اکانت شما، بدون نیاز به لاگین', 1650000, NULL, 'پرفروش', 1),
  ('game-items', '۸۱۰۰ سی پی کالاف دیوتی', 'شارژ مستقیم با یوزرنیم، تحویل در کمتر از ۱۰ دقیقه', 2350000, 2600000, 'تخفیف', 2),
  ('game-items', '۶۸۰۰ یوسی پابجی موبایل', 'شارژ یوسی با آی‌دی بازیکن، کاملا قانونی و امن', 1490000, NULL, NULL, 3),
  ('subscriptions', 'اشتراک اسپاتیفای ۳ ماهه', 'پرمیوم شخصی، تحویل روی ایمیل شما', 1250000, NULL, NULL, 1),
  ('subscriptions', 'اشتراک Netflix ۱ ماهه', 'پروفایل خصوصی ۴K، تضمین در طول اشتراک', 890000, 990000, 'پرفروش', 2)
) AS v(slug, title, description, price, old_price, badge, sort_order)
JOIN categories c ON c.slug = v.slug
WHERE NOT EXISTS (SELECT 1 FROM products p WHERE p.title = v.title);

INSERT INTO servers (name, plan, location, cpu, ram, disk, price, badge, sort_order)
SELECT v.name, v.plan, v.location, v.cpu, v.ram, v.disk, v.price, v.badge, v.sort_order
FROM (VALUES
  ('سرور مجازی آلمان', 'VPS 4GB', 'آلمان، فالکنشتاین', '۴ هسته', '۴ گیگابایت DDR4', '۷۵ گیگابایت NVMe', 1680000, 'پرطرفدار', 1),
  ('سرور مجازی آلمان', 'VPS 8GB', 'آلمان، فالکنشتاین', '۶ هسته', '۸ گیگابایت DDR4', '۱۲۰ گیگابایت NVMe', 3150000, NULL, 2),
  ('سرور مجازی آمریکا', 'VPS 2GB', 'آمریکا، اشبرن', '۲ هسته', '۲ گیگابایت DDR4', '۴۰ گیگابایت NVMe', 950000, 'اقتصادی', 3),
  ('سرور مجازی ایران', 'VPS 8GB', 'ایران، تهران', '۸ هسته', '۸ گیگابایت', '۱۰۰ گیگابایت NVMe', 3145000, NULL, 4),
  ('سرور گیم ماینکرافت', 'پلن استارتر', 'آلمان', '۲ هسته اختصاصی', '۴ گیگابایت RAM', '۳۰ گیگابایت NVMe', 1450000, 'مخصوص گیمر', 5),
  ('سرور گیم ماینکرافت', 'پلن حرفه‌ای', 'آلمان', '۴ هسته اختصاصی', '۸ گیگابایت RAM', '۶۰ گیگابایت NVMe', 2750000, NULL, 6),
  ('سرور دیسکورد', 'پلن کامونیتی', 'آمریکا', '۲ هسته', '۲ گیگابایت RAM', '۲۰ گیگابایت NVMe', 690000, 'ارزان‌ترین', 7)
) AS v(name, plan, location, cpu, ram, disk, price, badge, sort_order)
WHERE NOT EXISTS (
  SELECT 1 FROM servers s WHERE s.name = v.name AND s.plan = v.plan
);
