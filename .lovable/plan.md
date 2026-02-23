

## GadgetGram Enterprise -- অ্যাডমিন প্যানেল + Supabase ব্যাকএন্ড সেটআপ প্ল্যান

এই প্ল্যানটি Supabase (Lovable Cloud) সেটআপ করে সম্পূর্ণ অ্যাডমিন প্যানেলের কোর মডিউলগুলো একসাথে তৈরি করবে। এটি একটি বিশাল কাজ, তাই এটি কয়েকটি ধাপে ভাগ করা হবে। প্রথম ধাপে ফাউন্ডেশন + ড্যাশবোর্ড + প্রোডাক্ট CRUD + অর্ডার ম্যানেজমেন্ট তৈরি হবে।

---

### ধাপ ১: Supabase ডাটাবেজ সেটআপ

Lovable Cloud এর মাধ্যমে নিচের টেবিলগুলো তৈরি করা হবে:

**ডাটাবেজ টেবিলসমূহ:**

- **products** -- id, name, sku, category, brand, regular_price, sale_price, cost_price, stock_quantity, low_stock_alert, description, specifications (jsonb), tags (text[]), status (active/inactive/draft), images (text[]), featured, rating, review_count, created_at, updated_at
- **categories** -- id, name, slug, parent_id (self-referencing), image_url, sort_order, is_active
- **orders** -- id, order_number, customer_name, customer_phone, customer_email, shipping_address (jsonb), total_amount, subtotal, delivery_charge, payment_method, payment_status, order_status, notes, fraud_score, ip_address, created_at, updated_at
- **order_items** -- id, order_id (FK), product_id (FK), product_name, quantity, unit_price, total_price
- **inventory_log** -- id, product_id (FK), type (sale/return/stock_in/adjustment), quantity_change, stock_before, stock_after, note, created_at
- **coupons** -- id, code, discount_type (percentage/flat), discount_value, min_order, max_discount, valid_from, valid_to, usage_limit, used_count, is_active
- **user_roles** -- id, user_id (FK to auth.users), role (app_role enum: admin, manager, editor, sales, marketing, accountant)

**Auth ও RLS:**
- Supabase Auth সেটআপ (email/password)
- user_roles টেবিলে RLS পলিসি (has_role function ব্যবহার করে)
- products, orders, categories টেবিলে authenticated ইউজারদের জন্য RLS

---

### ধাপ ২: অ্যাডমিন লেআউট ও রাউটিং

- **অ্যাডমিন লগইন পেজ** (`/admin/login`) -- ইমেইল/পাসওয়ার্ড দিয়ে লগইন
- **অ্যাডমিন লেআউট** -- Shadcn Sidebar ব্যবহার করে সাইডবার নেভিগেশন
  - ড্যাশবোর্ড, প্রোডাক্ট, অর্ডার, ইনভেন্টরি, কুপন, রিপোর্ট, সেটিংস
- **Protected Routes** -- শুধু authenticated admin ইউজাররা অ্যাক্সেস পাবে

---

### ধাপ ৩: অ্যাডমিন ড্যাশবোর্ড

- আজকের অর্ডার সংখ্যা, সাপ্তাহিক সেলস, মোট প্রোডাক্ট, লো স্টক আইটেম -- চারটি স্ট্যাট কার্ড
- সেলস গ্রাফ (গত ৩০ দিন) -- Recharts ব্যবহার করে লাইন/বার চার্ট
- সাম্প্রতিক অর্ডার টেবিল (শেষ ১০টি)
- লো স্টক অ্যালার্ট লিস্ট

---

### ধাপ ৪: প্রোডাক্ট ম্যানেজমেন্ট (CRUD)

- **প্রোডাক্ট লিস্ট** -- টেবিল ভিউ, সার্চ, ফিল্টার (ক্যাটাগরি, স্ট্যাটাস, স্টক), পেজিনেশন
- **প্রোডাক্ট অ্যাড/এডিট ফর্ম** -- নাম, SKU, ক্যাটাগরি, প্রাইসিং (রেগুলার/সেল/কস্ট), স্টক, বিবরণ, স্পেসিফিকেশন (dynamic key-value), ইমেজ URL, ট্যাগ, স্ট্যাটাস
- **বাল্ক অ্যাকশন** -- সিলেক্টেড প্রোডাক্ট ডিলিট, স্ট্যাটাস পরিবর্তন
- **ক্যাটাগরি ম্যানেজমেন্ট** -- ক্যাটাগরি CRUD (প্যারেন্ট-চাইল্ড সাপোর্ট)

---

### ধাপ ৫: অর্ডার ম্যানেজমেন্ট

- **অর্ডার লিস্ট** -- ফিল্টার (স্ট্যাটাস, তারিখ), সার্চ (অর্ডার ID/ফোন/নাম)
- **অর্ডার ডিটেলস** -- কাস্টমার ইনফো, অর্ডারড আইটেমস, পেমেন্ট ইনফো, স্ট্যাটাস টাইমলাইন
- **স্ট্যাটাস আপডেট** -- Pending > Confirmed > Processing > Shipped > Delivered / Cancelled
- **ফ্রন্টএন্ড চেকআউট ইন্টিগ্রেশন** -- চেকআউট ফর্ম থেকে সরাসরি Supabase এ অর্ডার সেভ

---

### ধাপ ৬: ইনভেন্টরি ও কুপন

- **ইনভেন্টরি ড্যাশবোর্ড** -- মোট স্টক ভ্যালু, লো স্টক আইটেম, স্টক মুভমেন্ট লগ
- **স্টক অ্যাডজাস্টমেন্ট** -- ম্যানুয়ালি স্টক ইন/আউট করা, লগ রাখা
- **কুপন CRUD** -- কুপন তৈরি/এডিট/ডিলিট, ভ্যালিডিটি, ইউজেজ ট্র্যাকিং

---

### প্রযুক্তিগত বিবরণ

**নতুন ফাইলসমূহ:**
- `src/pages/admin/Login.tsx` -- অ্যাডমিন লগইন
- `src/pages/admin/Dashboard.tsx` -- ড্যাশবোর্ড
- `src/pages/admin/Products.tsx` -- প্রোডাক্ট লিস্ট
- `src/pages/admin/ProductForm.tsx` -- প্রোডাক্ট অ্যাড/এডিট
- `src/pages/admin/Categories.tsx` -- ক্যাটাগরি ম্যানেজমেন্ট
- `src/pages/admin/Orders.tsx` -- অর্ডার লিস্ট
- `src/pages/admin/OrderDetail.tsx` -- অর্ডার ডিটেলস
- `src/pages/admin/Inventory.tsx` -- ইনভেন্টরি
- `src/pages/admin/Coupons.tsx` -- কুপন ম্যানেজমেন্ট
- `src/pages/admin/Settings.tsx` -- সেটিংস
- `src/components/admin/AdminLayout.tsx` -- সাইডবার লেআউট
- `src/components/admin/AdminSidebar.tsx` -- নেভিগেশন সাইডবার
- `src/components/admin/StatsCard.tsx` -- স্ট্যাট কার্ড কম্পোনেন্ট
- `src/components/admin/ProtectedRoute.tsx` -- Auth গার্ড
- `src/integrations/supabase/client.ts` -- Supabase ক্লায়েন্ট
- `src/hooks/useAuth.ts` -- Auth হুক

**পরিবর্তিত ফাইলসমূহ:**
- `src/App.tsx` -- অ্যাডমিন রাউট যোগ
- `src/pages/Checkout.tsx` -- Supabase এ অর্ডার সেভ ইন্টিগ্রেশন
- `src/data/products.ts` -- Supabase থেকে ডেটা ফেচ করার অপশন (পরে মাইগ্রেট)

**Supabase মাইগ্রেশন:**
- ৭টি টেবিল তৈরি (products, categories, orders, order_items, inventory_log, coupons, user_roles)
- RLS পলিসি ও has_role function
- app_role enum

**ব্যবহৃত লাইব্রেরি (ইতিমধ্যে ইনস্টল আছে):**
- Recharts -- চার্ট/গ্রাফ
- Shadcn UI -- টেবিল, ফর্ম, ডায়ালগ, সাইডবার
- TanStack React Query -- ডেটা ফেচিং ও ক্যাশিং
- React Hook Form + Zod -- ফর্ম ভ্যালিডেশন

---

### পরবর্তী ধাপ (এই প্ল্যানের পরে)

- রোল-ভিত্তিক অ্যাক্সেস কন্ট্রোল UI
- সেলস/ফাইন্যান্সিয়াল রিপোর্টিং
- ফেইক অর্ডার ডিটেকশন রুলস
- বাল্ক ইম্পোর্ট/এক্সপোর্ট (CSV/Excel)
- নোটিফিকেশন সিস্টেম
- AI ফিচারস ইন্টিগ্রেশন

