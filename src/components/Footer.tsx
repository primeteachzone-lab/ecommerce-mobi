import { Phone, Mail, Facebook, Instagram, MapPin, ArrowUp, Heart, Zap } from "lucide-react";
import { useStoreSettings } from "@/hooks/useStoreSettings";
import { motion } from "framer-motion";

const Footer = () => {
  const { data: settings } = useStoreSettings();
  const contact = settings?.contactInfo;
  const phone = contact?.phone || "+8801XXXXXXXXX";
  const email = contact?.email || "info@gadgetgram.com";
  const address = contact?.address || "ঢাকা, বাংলাদেশ";
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer id="contact" className="relative bg-primary text-primary-foreground">
      {/* Top accent gradient line */}
      <div className="h-1 w-full bg-gradient-to-r from-accent/0 via-accent to-accent/0" />

      <div className="container py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-accent shadow-gold">
                <span className="font-display text-xl font-extrabold text-accent-foreground">G</span>
                <div className="absolute -inset-1 rounded-xl bg-accent/20 blur-md" />
              </div>
              <div>
                <span className="font-display text-xl font-extrabold">
                  Gadget<span className="text-accent">Gram</span>
                </span>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/30">
                  প্রিমিয়াম গ্যাজেট স্টোর
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/40">
              প্রিমিয়াম গ্যাজেটের বিশ্বস্ত ঠিকানা। অরিজিনাল প্রোডাক্ট, ওয়ারেন্টি ও আফটার-সেলস সাপোর্ট সহ।
            </p>

            {/* Social links - enhanced */}
            <div className="mt-6 flex gap-3">
              {[
                { Icon: Facebook, label: "Facebook", color: "hover:bg-blue-600" },
                { Icon: Instagram, label: "Instagram", color: "hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500" },
              ].map(({ Icon, label, color }) => (
                <a
                  key={label}
                  href="#"
                  className={`flex h-11 w-11 items-center justify-center rounded-xl bg-primary-foreground/[0.04] text-primary-foreground/40 transition-all duration-300 ${color} hover:text-white hover:scale-110 hover:shadow-lg`}
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="mb-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-accent">
              <Zap className="h-3 w-3" />
              দ্রুত লিংক
            </h4>
            <div className="space-y-3.5">
              {[
                { label: "হোম", href: "/" },
                { label: "সমস্ত প্রোডাক্ট", href: "/products" },
                { label: "ব্লগ/টিপস", href: "/blog" },
                { label: "যোগাযোগ", href: "#contact" },
              ].map((item) => (
                <a key={item.label} href={item.href} className="group flex items-center gap-2 text-sm text-primary-foreground/40 transition-all duration-300 hover:text-accent hover:translate-x-1">
                  <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-4" />
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="mb-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-accent">
              <Mail className="h-3 w-3" />
              যোগাযোগ
            </h4>
            <div className="space-y-4">
              <a href={`tel:${phone}`} className="group flex items-center gap-3 text-sm text-primary-foreground/40 hover:text-accent transition-all duration-300">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-foreground/[0.04] transition-all group-hover:bg-accent/15 group-hover:scale-105">
                  <Phone className="h-3.5 w-3.5" />
                </div>
                {phone}
              </a>
              <a href={`mailto:${email}`} className="group flex items-center gap-3 text-sm text-primary-foreground/40 hover:text-accent transition-all duration-300">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-foreground/[0.04] transition-all group-hover:bg-accent/15 group-hover:scale-105">
                  <Mail className="h-3.5 w-3.5" />
                </div>
                {email}
              </a>
              <div className="flex items-start gap-3 text-sm text-primary-foreground/40">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/[0.04]">
                  <MapPin className="h-3.5 w-3.5" />
                </div>
                {address}
              </div>
            </div>

            {/* Payment */}
            <div className="mt-8">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-primary-foreground/20">পেমেন্ট মেথড</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "💵 ক্যাশ অন ডেলিভারি" },
                  { label: "📱 bKash" },
                  { label: "📱 Nagad" },
                ].map((pm) => (
                  <span key={pm.label} className="rounded-lg border border-primary-foreground/[0.06] bg-primary-foreground/[0.03] px-3.5 py-2 text-[10px] font-medium text-primary-foreground/35 transition-all duration-300 hover:border-accent/20 hover:text-accent/60 hover:bg-accent/5">
                    {pm.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/[0.06] pt-7 md:flex-row">
          <p className="flex items-center gap-1.5 text-xs text-primary-foreground/25">
            © {new Date().getFullYear()} GadgetGram. সর্বস্বত্ব সংরক্ষিত।
            <span className="text-primary-foreground/10">|</span>
            Made with <Heart className="h-3 w-3 text-destructive/60" /> in BD
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            className="group flex h-11 w-11 items-center justify-center rounded-xl bg-primary-foreground/[0.05] text-primary-foreground/30 transition-all hover:bg-accent hover:text-accent-foreground hover:shadow-gold"
            title="উপরে যান"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
