

# BD Courier API ইন্টিগ্রেশন

## কী হবে
অ্যাডমিন প্যানেলের অর্ডার ডিটেলস পেজে কাস্টমারের ফোন নাম্বার দিয়ে BD Courier API থেকে কুরিয়ার স্ট্যাটাস চেক করার ফিচার যোগ হবে। এতে অ্যাডমিন সরাসরি দেখতে পারবেন কোন কোন কুরিয়ার সার্ভিস ওই এলাকায় ডেলিভারি দেয়।

## ধাপসমূহ

### ধাপ ১: API Key সিক্রেট হিসেবে সংরক্ষণ
- BD Courier এর API Key সিক্রেট হিসেবে সেভ করা হবে (`BDCOURIER_API_KEY`)
- এটি শুধুমাত্র ব্যাকএন্ড ফাংশন থেকে অ্যাক্সেসযোগ্য হবে

### ধাপ ২: Backend Function তৈরি
- `supabase/functions/courier-check/index.ts` নামে একটি ব্যাকএন্ড ফাংশন তৈরি হবে
- এটি কাস্টমারের ফোন নাম্বার নিয়ে `https://bdcourier.com/api/courier-check` এ POST রিকোয়েস্ট পাঠাবে
- API Key সার্ভার সাইডে থাকবে, ফ্রন্টএন্ডে এক্সপোজ হবে না

### ধাপ ৩: অর্ডার ডিটেলস পেজে UI যোগ
- `src/pages/admin/OrderDetail.tsx` এ "কুরিয়ার চেক" বাটন যোগ হবে
- বাটনে ক্লিক করলে কাস্টমারের ফোন নাম্বার দিয়ে API কল হবে
- রেজাল্ট একটি কার্ডে দেখাবে কোন কোন কুরিয়ার সার্ভিস পাওয়া যায়

---

## টেকনিক্যাল ডিটেলস

### Edge Function: `courier-check/index.ts`
```text
POST /courier-check
Body: { "phone": "01XXXXXXXXX" }
Response: BD Courier API response (courier availability data)
```

- CORS headers যোগ থাকবে
- `BDCOURIER_API_KEY` সিক্রেট থেকে Bearer token ব্যবহার করবে
- config.toml এ `verify_jwt = false` সেট করা হবে (অ্যাডমিন পেজ থেকে কল হবে)

### OrderDetail.tsx আপডেট
- "কুরিয়ার চেক" বাটন কাস্টমার ফোন নাম্বার সেকশনে যোগ হবে
- লোডিং স্টেট ও এরর হ্যান্ডলিং থাকবে
- API রেসপন্স অনুযায়ী কুরিয়ার সার্ভিসের তালিকা দেখাবে

