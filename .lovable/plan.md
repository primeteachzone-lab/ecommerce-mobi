

## ইনকমপ্লিট অর্ডার ট্র্যাকিং সিস্টেম — বাস্তবায়ন পরিকল্পনা

এই সিস্টেমটি সেই কাস্টমারদের ট্র্যাক করবে যারা চেকআউটে নাম/ফোন দিয়েও অর্ডার সম্পন্ন করেনি। অ্যাডমিন ড্যাশবোর্ড থেকে তাদের কনভার্ট করা যাবে।

---

### ১. ডাটাবেস — নতুন `incomplete_orders` টেবিল

```text
incomplete_orders
├── id (uuid, PK)
├── customer_name (text, nullable)
├── customer_phone (text, nullable)
├── customer_email (text, nullable)
├── product_info (jsonb) — [{name, id, price, quantity, image}]
├── page_source (text) — "checkout" / "cod_modal" / "product_page"
├── form_data (jsonb) — আংশিক ফর্ম ডেটা (address, division ইত্যাদি)
├── status (text, default 'abandoned') — abandoned / contacted / converted / dismissed
├── converted_order_id (uuid, nullable) — কনভার্ট হলে orders.id রেফারেন্স
├── notes (text, nullable)
├── ip_address (text, nullable)
├── created_at (timestamptz)
├── updated_at (timestamptz)
```

RLS: Public INSERT (anonymous visitors), Admin/Manager/Sales ALL access।

---

### ২. ফ্রন্টএন্ড ক্যাপচার লজিক

**Checkout.tsx** এবং **CodOrderModal.tsx** — যখন ইউজার নাম বা ফোন ফিল্ডে কিছু টাইপ করে:
- `onBlur` বা debounced `onChange` এ ডেটা `incomplete_orders` টেবিলে সেভ হবে (upsert by phone+session)
- অর্ডার সফল হলে সেই incomplete entry ডিলিট বা `status = 'converted'` করা হবে
- `beforeunload` ইভেন্টে ফাইনাল সেভ

---

### ৩. অ্যাডমিন সাইডবার আপডেট

`AdminSidebar.tsx` — অর্ডার সাব-মেনুতে নতুন আইটেম:
```text
অর্ডার
├─ সব অর্ডার
├─ পেন্ডিং
├─ শিপড
├─ ডেলিভারড
└─ ⚠️ ইনকমপ্লিট [১২]  ← নতুন (ব্যাজ সহ কাউন্ট)
```

---

### ৪. নতুন পেজ — `src/pages/admin/IncompleteOrders.tsx`

**স্ট্যাটস হেডার:**
- মোট ইনকমপ্লিট / আজকে / এই সপ্তাহে
- ফোন দেওয়া হয়েছে / ইমেইল দেওয়া হয়েছে কাউন্ট

**টেবিল:**
- সময়, কাস্টমার ইনফো, প্রোডাক্ট, পেজ সোর্স, স্ট্যাটাস
- কালার ইন্ডিকেটর (🔴 আজ, 🟡 গতকাল, 🟠 ২-৭ দিন, 🔵 পুরানো)
- সার্চ (ফোন/নাম) ও ডেট ফিল্টার
- "অর্ডার কনফার্ম" বাটন → প্রি-ফিল্ড অর্ডার মডাল
- "ডিসমিস" বাটন → লিস্ট থেকে সরানো

**কনভার্ট ফ্লো:**
- "অর্ডার কনফার্ম" ক্লিকে একটি মডাল খুলবে
- কাস্টমারের নাম, ফোন, প্রোডাক্ট প্রি-ফিল্ড থাকবে
- শুধু ঠিকানা যোগ করে কনফার্ম করলেই `orders` টেবিলে ইনসার্ট হবে
- incomplete_orders এ `status = 'converted'` ও `converted_order_id` সেট হবে

---

### ৫. রাউটিং — `App.tsx`

নতুন রাউট: `/admin/incomplete-orders` → `IncompleteOrders` কম্পোনেন্ট

---

### ফাইল পরিবর্তন সারসংক্ষেপ

| ফাইল | পরিবর্তন |
|---|---|
| **DB Migration** | `incomplete_orders` টেবিল তৈরি |
| `src/pages/admin/IncompleteOrders.tsx` | নতুন ড্যাশবোর্ড পেজ |
| `src/components/admin/IncompleteOrderConvertModal.tsx` | কনভার্ট মডাল |
| `src/components/admin/AdminSidebar.tsx` | মেনু আইটেম + লাইভ কাউন্ট ব্যাজ |
| `src/App.tsx` | নতুন রাউট |
| `src/pages/Checkout.tsx` | ইনকমপ্লিট ক্যাপচার লজিক |
| `src/components/CodOrderModal.tsx` | ইনকমপ্লিট ক্যাপচার লজিক |

> **দ্রষ্টব্য:** বাল্ক SMS/Email/কুপন অফার ফিচারগুলো পরবর্তী ফেজে যোগ করা হবে। প্রথমে ক্যাপচার + ড্যাশবোর্ড + কনভার্ট ফ্লো তৈরি হবে।

