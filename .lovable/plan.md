

# GadgetGram অ্যাডমিন প্যানেল আল্টিমেট আপগ্রেড

আপনার গাইড অনুসারে বর্তমানে যা আছে এবং যা নতুন যোগ হবে:

## বর্তমান অবস্থা (ইতোমধ্যে তৈরি)
- Dashboard: Stats, Charts, Quick Status, Top Products, Low Stock
- Orders: Full lifecycle, Steadfast single booking, status sync, courier check
- Order Detail: 6-tab structure
- Products, Categories, Inventory, Coupons, Settings pages

## নতুন যা যোগ হবে

### 1. সাইডবার আপগ্রেড (`AdminSidebar.tsx`)
- অর্ডার সাব-মেনু: সব অর্ডার, পেন্ডিং, শিপড
- নতুন "ফাইন্যান্স" মেনু আইটেম (💰 আইকন)
- নতুন "কাস্টমার" মেনু আইটেম (👥 আইকন) — কাস্টমার লিস্ট পেজ

### 2. বাল্ক শিপিং ফিচার (`Orders.tsx`)
- চেকবক্স দিয়ে একাধিক `in_review` অর্ডার সিলেক্ট
- "🚀 বাল্ক শিপিং" বাটন — সিলেক্টেড অর্ডার একসাথে Steadfast-এ পাঠানো
- শিপিং প্রিভিউ: মোট অর্ডার, মোট COD, এস্টিমেটেড চার্জ দেখাবে
- Steadfast Bulk API (`bulk_create`) ব্যবহার করবে

### 3. ফাইন্যান্স পেজ (নতুন `Finance.tsx`)
- 6টি KPI কার্ড: মোট সেলস, কুরিয়ার চার্জ, নেট প্রফিট, পেন্ডিং পেমেন্ট, কুরিয়ার ব্যালেন্স (Steadfast API), রিটার্ন চার্জ
- কুরিয়ার ওয়াইজ চার্জ টেবিল (Steadfast ডেটা থেকে)
- ডেইলি ট্রানজেকশন লিস্ট (ডেলিভারড অর্ডার থেকে)
- মাসিক সেলস ট্রেন্ড চার্ট
- ডেট ফিল্টার (আজ/সপ্তাহ/মাস)

### 4. কাস্টমার পেজ (নতুন `Customers.tsx`)
- অর্ডার ডেটা থেকে ইউনিক কাস্টমার লিস্ট
- প্রতিটি কাস্টমারের মোট অর্ডার, মোট খরচ, শেষ অর্ডারের তারিখ
- ফোন/নাম দিয়ে সার্চ
- কল ও WhatsApp বাটন

### 5. ড্যাশবোর্ডে Steadfast ব্যালেন্স (`Dashboard.tsx`)
- Steadfast API থেকে রিয়েল-টাইম ব্যালেন্স দেখাবে
- কুরিয়ার ব্যালেন্স কার্ড যোগ হবে

### 6. অর্ডার টেবিলে এক্সপোর্ট বাটন (`Orders.tsx`)
- CSV এক্সপোর্ট ফাংশনালিটি

## টেকনিক্যাল ডিটেইলস

### নতুন ফাইলসমূহ
- `src/pages/admin/Finance.tsx` — ফাইন্যান্স ড্যাশবোর্ড
- `src/pages/admin/Customers.tsx` — কাস্টমার লিস্ট

### পরিবর্তিত ফাইলসমূহ
- `src/App.tsx` — নতুন রাউট যোগ (`/admin/finance`, `/admin/customers`)
- `src/components/admin/AdminSidebar.tsx` — নতুন মেনু আইটেম
- `src/pages/admin/Orders.tsx` — বাল্ক সিলেক্ট + বাল্ক শিপিং + CSV এক্সপোর্ট
- `src/pages/admin/Dashboard.tsx` — Steadfast ব্যালেন্স কার্ড

### ডাটাবেস পরিবর্তন
- কোনো নতুন টেবিল লাগবে না — সবকিছু existing `orders`, `order_items` টেবিল থেকে calculate হবে

### API ব্যবহার
- Steadfast `get_balance` API — ব্যালেন্স দেখানোর জন্য
- Steadfast `bulk_create` API — বাল্ক শিপিংয়ের জন্য

