import appleWatchImg from "@/assets/products/apple-watch-ultra-2.jpg";
import samsungWatchImg from "@/assets/products/samsung-galaxy-watch-6.jpg";
import sonyEarbudsImg from "@/assets/products/sony-wf-1000xm5.jpg";
import airpodsImg from "@/assets/products/airpods-pro-2.jpg";
import ankerImg from "@/assets/products/anker-powercore-26800.jpg";
import samsungBatteryImg from "@/assets/products/samsung-wireless-battery.jpg";
import echoDotImg from "@/assets/products/echo-dot-5.jpg";
import nestMiniImg from "@/assets/products/google-nest-mini.jpg";

export type Category = "smartwatch" | "earphone" | "powerbank" | "smarthome";

export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  originalPrice?: number;
  category: Category;
  images: string[];
  specs: { label: string; value: string }[];
  stock: number;
  featured: boolean;
}

export const categories: { id: Category; name: string; icon: string }[] = [
  { id: "smartwatch", name: "স্মার্ট ওয়াচ", icon: "Watch" },
  { id: "earphone", name: "ওয়্যারলেস ইয়ারফোন", icon: "Headphones" },
  { id: "powerbank", name: "পাওয়ার ব্যাংক", icon: "BatteryCharging" },
  { id: "smarthome", name: "স্মার্ট হোম", icon: "Home" },
];

export const products: Product[] = [
  {
    id: "sw-001",
    name: "Apple Watch Ultra 2",
    shortDescription: "প্রিমিয়াম টাইটানিয়াম স্মার্টওয়াচ",
    fullDescription: "Apple Watch Ultra 2 হলো Apple-এর সবচেয়ে শক্তিশালী এবং টেকসই স্মার্টওয়াচ। টাইটানিয়াম কেসিং, ডুয়াল-ফ্রিকোয়েন্সি GPS, এবং 36 ঘণ্টা পর্যন্ত ব্যাটারি লাইফ সহ এটি অ্যাডভেঞ্চার প্রেমীদের জন্য আদর্শ।",
    price: 89999,
    originalPrice: 95000,
    category: "smartwatch",
    images: [appleWatchImg],
    specs: [
      { label: "ডিসপ্লে", value: "49mm Always-On Retina LTPO OLED" },
      { label: "ব্যাটারি", value: "৩৬ ঘণ্টা (সাধারণ ব্যবহার)" },
      { label: "ওয়াটার রেজিস্ট্যান্স", value: "100m / EN13319" },
      { label: "প্রসেসর", value: "S9 SiP" },
      { label: "স্টোরেজ", value: "64GB" },
    ],
    stock: 5,
    featured: true,
  },
  {
    id: "sw-002",
    name: "Samsung Galaxy Watch 6 Classic",
    shortDescription: "ক্লাসিক ডিজাইনের স্মার্টওয়াচ",
    fullDescription: "Samsung Galaxy Watch 6 Classic তার রোটেটিং বেজেল ডিজাইনের জন্য বিখ্যাত। Wear OS চালিত, BioActive সেন্সর সহ স্বাস্থ্য মনিটরিং এবং স্টাইলিশ লুকের এক অনন্য সমন্বয়।",
    price: 34999,
    category: "smartwatch",
    images: [samsungWatchImg],
    specs: [
      { label: "ডিসপ্লে", value: "47mm Super AMOLED" },
      { label: "ব্যাটারি", value: "৪০+ ঘণ্টা" },
      { label: "OS", value: "Wear OS 4" },
      { label: "সেন্সর", value: "BioActive Sensor" },
    ],
    stock: 12,
    featured: true,
  },
  {
    id: "ep-001",
    name: "Sony WF-1000XM5",
    shortDescription: "আল্টিমেট নয়েজ ক্যান্সেলিং ইয়ারবাড",
    fullDescription: "Sony WF-1000XM5 বিশ্বের সেরা নয়েজ ক্যান্সেলিং ট্রু ওয়্যারলেস ইয়ারবাড। LDAC, DSEE Extreme, এবং মাল্টিপয়েন্ট কানেকশন সহ এটি অডিওফাইলদের জন্য তৈরি।",
    price: 25000,
    category: "earphone",
    images: [sonyEarbudsImg],
    specs: [
      { label: "ড্রাইভার", value: "8.4mm Dynamic" },
      { label: "ANC", value: "Industry Leading" },
      { label: "ব্যাটারি", value: "8 ঘণ্টা (ANC On)" },
      { label: "ব্লুটুথ", value: "5.3" },
      { label: "কোডেক", value: "LDAC, AAC, SBC" },
    ],
    stock: 3,
    featured: true,
  },
  {
    id: "ep-002",
    name: "AirPods Pro (2nd Gen)",
    shortDescription: "অ্যাডাপ্টিভ অডিও সহ প্রিমিয়াম ইয়ারবাড",
    fullDescription: "AirPods Pro 2nd Generation এ রয়েছে H2 চিপ, অ্যাডাপ্টিভ অডিও, পার্সোনালাইজড স্প্যাশিয়াল অডিও এবং USB-C চার্জিং। Apple ইকোসিস্টেমের জন্য সেরা।",
    price: 22999,
    category: "earphone",
    images: [airpodsImg],
    specs: [
      { label: "চিপ", value: "Apple H2" },
      { label: "ANC", value: "অ্যাডাপ্টিভ ট্রান্সপারেন্সি" },
      { label: "ব্যাটারি", value: "6 ঘণ্টা (ANC On)" },
      { label: "চার্জিং", value: "USB-C, MagSafe, Qi" },
    ],
    stock: 8,
    featured: true,
  },
  {
    id: "pb-001",
    name: "Anker PowerCore 26800mAh",
    shortDescription: "হাই-ক্যাপাসিটি পাওয়ার ব্যাংক",
    fullDescription: "Anker PowerCore 26800mAh পাওয়ার ব্যাংক দিয়ে আপনার ফোন ৬ বারেরও বেশি চার্জ করুন। ডুয়াল ইনপুট, ট্রিপল আউটপুট এবং PowerIQ টেকনোলজি সহ।",
    price: 4500,
    category: "powerbank",
    images: [ankerImg],
    specs: [
      { label: "ক্যাপাসিটি", value: "26800mAh" },
      { label: "আউটপুট", value: "3x USB-A (3A max)" },
      { label: "ইনপুট", value: "Micro-USB + USB-C" },
      { label: "ওজন", value: "495g" },
    ],
    stock: 20,
    featured: false,
  },
  {
    id: "pb-002",
    name: "Samsung 25W Wireless Battery Pack",
    shortDescription: "ওয়্যারলেস চার্জিং পাওয়ার ব্যাংক",
    fullDescription: "Samsung 25W Wireless Battery Pack এ রয়েছে 10,000mAh ক্যাপাসিটি, 25W সুপার ফাস্ট চার্জিং এবং Qi ওয়্যারলেস চার্জিং সাপোর্ট।",
    price: 5999,
    originalPrice: 6999,
    category: "powerbank",
    images: [samsungBatteryImg],
    specs: [
      { label: "ক্যাপাসিটি", value: "10,000mAh" },
      { label: "ওয়্যারলেস", value: "Qi 15W" },
      { label: "ফাস্ট চার্জ", value: "25W USB-C PD" },
    ],
    stock: 15,
    featured: true,
  },
  {
    id: "sh-001",
    name: "Amazon Echo Dot (5th Gen)",
    shortDescription: "Alexa সহ স্মার্ট স্পিকার",
    fullDescription: "Amazon Echo Dot 5th Gen এ রয়েছে উন্নত অডিও কোয়ালিটি, বিল্ট-ইন তাপমাত্রা সেন্সর, এবং Alexa ভয়েস কন্ট্রোল। আপনার স্মার্ট হোমের কেন্দ্রবিন্দু।",
    price: 4999,
    category: "smarthome",
    images: [echoDotImg],
    specs: [
      { label: "অ্যাসিস্ট্যান্ট", value: "Amazon Alexa" },
      { label: "স্পিকার", value: "1.73\" Full-Range" },
      { label: "কানেক্টিভিটি", value: "Wi-Fi, Bluetooth 5.0" },
      { label: "সেন্সর", value: "তাপমাত্রা" },
    ],
    stock: 10,
    featured: true,
  },
  {
    id: "sh-002",
    name: "Google Nest Mini",
    shortDescription: "Google Assistant স্মার্ট স্পিকার",
    fullDescription: "Google Nest Mini দিয়ে আপনার বাড়িকে স্মার্ট করুন। Google Assistant দিয়ে লাইট নিয়ন্ত্রণ, মিউজিক প্লে, এবং প্রশ্নের উত্তর পান।",
    price: 3999,
    category: "smarthome",
    images: [nestMiniImg],
    specs: [
      { label: "অ্যাসিস্ট্যান্ট", value: "Google Assistant" },
      { label: "স্পিকার", value: "40mm Driver" },
      { label: "কানেক্টিভিটি", value: "Wi-Fi, Bluetooth 5.0" },
    ],
    stock: 0,
    featured: false,
  },
];

export const WHATSAPP_NUMBER = "8801XXXXXXXXX";
export const PHONE_NUMBER = "+8801XXXXXXXXX";

export function getWhatsAppLink(productName?: string) {
  const message = productName
    ? `হ্যালো, আমি ${productName} সম্পর্কে জানতে চাই।`
    : "হ্যালো, আমি GadgetGram থেকে একটি প্রোডাক্ট সম্পর্কে জানতে চাই।";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(price: number) {
  return `৳${price.toLocaleString("bn-BD")}`;
}

export function getStockLabel(stock: number) {
  if (stock === 0) return { text: "স্টক আউট", color: "text-destructive" };
  if (stock <= 5) return { text: `মাত্র ${stock}টি বাকি`, color: "text-destructive" };
  return { text: "স্টকে আছে", color: "text-success" };
}
