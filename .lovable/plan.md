

## চেকআউট থেকে ডাটাবেজে অর্ডার সেভ ইন্টিগ্রেশন

বর্তমানে চেকআউট পেজ শুধু WhatsApp এ মেসেজ পাঠায়। এই আপডেটে অর্ডার সরাসরি ডাটাবেজে সেভ হবে এবং একটি সাকসেস পেজ দেখাবে।

---

### কী পরিবর্তন হবে

**`src/pages/Checkout.tsx` আপডেট:**
- `handleSubmit` ফাংশনে Supabase ইন্টিগ্রেশন যোগ হবে
- প্রথমে `orders` টেবিলে অর্ডার ইনসার্ট হবে (customer info, shipping address, payment method, amounts)
- তারপর `order_items` টেবিলে প্রতিটি প্রোডাক্ট আইটেম ইনসার্ট হবে
- সফল হলে WhatsApp মেসেজও পাঠাবে (আগের মতো)
- একটি লোডিং স্টেট যোগ হবে (ডাবল সাবমিট ঠেকাতে)
- এরর হ্যান্ডলিং যোগ হবে (ডাটাবেজ এরর হলে ইউজারকে জানাবে)

**নতুন ফাইল `src/pages/OrderSuccess.tsx`:**
- অর্ডার কনফার্মেশন পেজ তৈরি হবে
- অর্ডার নম্বর দেখাবে
- হোমপেজে ফিরে যাওয়ার বাটন থাকবে

**`src/App.tsx` আপডেট:**
- `/order-success/:orderNumber` রাউট যোগ হবে

---

### প্রযুক্তিগত বিবরণ

**Checkout.tsx এ নতুন ফ্লো:**

1. ফর্ম সাবমিটে প্রথমে `orders` টেবিলে ইনসার্ট:
   - `order_number`: ডাটাবেজ ট্রিগার অটো জেনারেট করবে (ORD-YYMMDD-XXXX ফরম্যাট)
   - `shipping_address`: jsonb হিসেবে division, district, thana, address সেভ হবে
   - `payment_method`, `subtotal`, `delivery_charge`, `total_amount` সেভ হবে

2. রিটার্ন হওয়া অর্ডার ID দিয়ে `order_items` এ আইটেমগুলো ইনসার্ট

3. সফল হলে কার্ট ক্লিয়ার করে `/order-success/:orderNumber` এ রিডাইরেক্ট

4. WhatsApp মেসেজও পাঠাবে (অপশনাল ব্যাকআপ হিসেবে)

**RLS নোট:** `orders` ও `order_items` টেবিলে ইতিমধ্যে "Anyone can create" INSERT পলিসি আছে, তাই anonymous ইউজাররাও অর্ডার দিতে পারবে।

