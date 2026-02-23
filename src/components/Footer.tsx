import { Phone, Mail, Facebook, Instagram, MapPin, ArrowUpRight } from "lucide-react";
import { PHONE_NUMBER } from "@/data/products";

const Footer = () => (
  <footer id="contact" className="relative overflow-hidden border-t bg-primary text-primary-foreground">
    {/* Decorative */}
    <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-accent/5 blur-[120px]" />

    <div className="container relative py-16 md:py-20">
      <div className="grid gap-12 md:grid-cols-4">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
              <span className="font-display text-lg font-extrabold text-accent-foreground">G</span>
            </div>
            <span className="font-display text-xl font-extrabold">
              Gadget<span className="text-accent">Gram</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm font-bengali text-sm leading-relaxed text-primary-foreground/60">
            প্রিমিয়াম গ্যাজেটের বিশ্বস্ত ঠিকানা। আমরা শুধুমাত্র অরিজিনাল এবং সেরা মানের প্রোডাক্ট সরবরাহ করি, ওয়ারেন্টি ও সম্পূর্ণ আফটার-সেলস সাপোর্ট সহ।
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#" className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/5 text-primary-foreground/60 transition-all hover:bg-accent hover:text-accent-foreground">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="#" className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/5 text-primary-foreground/60 transition-all hover:bg-accent hover:text-accent-foreground">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-accent">দ্রুত লিংক</h4>
          <div className="space-y-3">
            {["হোম", "সমস্ত প্রোডাক্ট", "ব্লগ/টিপস", "যোগাযোগ"].map((item) => (
              <a key={item} href="#" className="group flex items-center gap-1.5 text-sm text-primary-foreground/60 transition-colors hover:text-accent">
                {item}
                <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-accent">যোগাযোগ</h4>
          <div className="space-y-3">
            <a href={`tel:${PHONE_NUMBER}`} className="flex items-center gap-2.5 text-sm text-primary-foreground/60 transition-colors hover:text-accent">
              <Phone className="h-4 w-4 shrink-0" /> {PHONE_NUMBER}
            </a>
            <a href="mailto:info@gadgetgram.com" className="flex items-center gap-2.5 text-sm text-primary-foreground/60 transition-colors hover:text-accent">
              <Mail className="h-4 w-4 shrink-0" /> info@gadgetgram.com
            </a>
            <div className="flex items-start gap-2.5 text-sm text-primary-foreground/60">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5" /> ঢাকা, বাংলাদেশ
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 md:flex-row">
        <p className="text-xs text-primary-foreground/40">
          © {new Date().getFullYear()} GadgetGram. সর্বস্বত্ব সংরক্ষিত।
        </p>
        <p className="text-xs text-primary-foreground/30">
          ডিজাইন ও ডেভেলপমেন্ট — ডিজিটাল আর্কিটেক্ট
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
