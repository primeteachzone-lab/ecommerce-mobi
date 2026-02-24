

# অর্ডার স্ট্যাটাস ওয়ার্কফ্লো আপডেট

## নতুন ওয়ার্কফ্লো

```text
pending → confirmed → in_review → processing → shipped → delivered/cancelled
                                       ↑
                                  Steadfast-এ পাঠানো হবে এখানে
                                  Parcel ID দেখাবে
                                  shipped/delivered/cancelled অটো সিঙ্ক
```

## পরিবর্তনসমূহ

### 1. ডাটাবেস মাইগ্রেশন
- `order_status` enum-এ `in_review` ভ্যালু যোগ করা হবে (`confirmed`-এর পরে)

### 2. `src/pages/admin/Orders.tsx` আপডেট

**স্ট্যাটাস লেবেল/কালার/আইকন:**
- `in_review` যোগ হবে -- লেবেল: "ইন-রিভিউ", কালার: orange/amber, আইকন: `FileSearch` বা `ClipboardCheck`

**অ্যাকশন বাটন লজিক পরিবর্তন:**
- `pending` অর্ডারে → CheckCircle (কনফার্ম মোডাল) -- এটা আগের মতোই
- `confirmed` অর্ডারে → "ইন-রিভিউ" বাটন (এক ক্লিকে `in_review`-তে পাঠাবে)
- `in_review` অর্ডারে → Zap (⚡) বাটন (Steadfast-এ পাঠাবে)

**`sendToSteadfast` ফাংশন পরিবর্তন:**
- Steadfast-এ বুকিং হওয়ার পর স্ট্যাটাস `processing`-এ যাবে (`shipped`-এর বদলে)
- Parcel ID, tracking number সব `shipping_address` JSON-এ সেভ হবে

**স্ট্যাটাস কলামে Parcel ID দেখানো:**
- `processing` স্ট্যাটাসে Parcel ID দেখাবে (যেমন: `Parcel Id: #222218248`)
- `shipped` স্ট্যাটাসেও tracking number দেখাবে

**ফিল্টার ট্যাগ:**
- `in_review` ফিল্টার ট্যাগ যোগ হবে (confirmed-এর পরে, processing-এর আগে)

**অটো সিঙ্ক লজিক পরিবর্তন:**
- `syncAllShipped` ফাংশন `processing` এবং `shipped` দুটোই চেক করবে
- Steadfast থেকে `in_transit`/`dispatched` পেলে → `shipped`
- `delivered` পেলে → `delivered`
- `cancelled` পেলে → `cancelled`

### 3. টেকনিক্যাল ডিটেইলস

- ডাটাবেস enum আপডেটের জন্য SQL: `ALTER TYPE order_status ADD VALUE 'in_review' AFTER 'confirmed'`
- কোনো নতুন ফাইল তৈরি হবে না
- `OrderConfirmModal` কোনো পরিবর্তন হবে না
- শুধু `Orders.tsx` এবং ডাটাবেস আপডেট হবে

