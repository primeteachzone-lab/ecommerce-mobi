import { Phone, Mail, Facebook, Instagram } from "lucide-react";
import { PHONE_NUMBER } from "@/data/products";

const Footer = () => (
  <footer id="contact" className="border-t bg-primary py-12 text-primary-foreground">
    <div className="container">
      <div className="grid gap-8 md:grid-cols-3">
        {/* Brand */}
        <div>
          <h3 className="text-xl font-bold">
            Gadget<span className="text-accent">Gram</span>
          </h3>
          <p className="mt-2 text-sm text-primary-foreground/70">
            প্রিমিয়াম গ্যাজেটের বিশ্বস্ত ঠিকানা। অরিজিনাল প্রোডাক্ট, ওয়ারেন্টি সহ।
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">যোগাযোগ</h4>
          <div className="space-y-2 text-sm text-primary-foreground/70">
            <a href={`tel:${PHONE_NUMBER}`} className="flex items-center gap-2 hover:text-accent">
              <Phone className="h-4 w-4" /> {PHONE_NUMBER}
            </a>
            <a href="mailto:info@gadgetgram.com" className="flex items-center gap-2 hover:text-accent">
              <Mail className="h-4 w-4" /> info@gadgetgram.com
            </a>
          </div>
        </div>

        {/* Social */}
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">ফলো করুন</h4>
          <div className="flex gap-3">
            <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-accent hover:text-accent-foreground">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-accent hover:text-accent-foreground">
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-primary-foreground/10 pt-6 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} GadgetGram. সর্বস্বত্ব সংরক্ষিত।
      </div>
    </div>
  </footer>
);

export default Footer;
