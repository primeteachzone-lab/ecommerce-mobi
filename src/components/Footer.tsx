import { Phone, Mail, Facebook, Instagram, MapPin, ArrowUp, Heart } from "lucide-react";
import { useStoreSettings } from "@/hooks/useStoreSettings";

const Footer = () => {
  const { data: settings } = useStoreSettings();
  const contact = settings?.contactInfo;
  const phone = contact?.phone || "+8801XXXXXXXXX";
  const email = contact?.email || "info@gadgetgram.com";
  const address = contact?.address || "ঢাকা, বাংলাদেশ";
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer id="contact" className="relative border-t border-primary-foreground/5 bg-primary text-primary-foreground">
      {/* Top decorative line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="container py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand — wider */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent shadow-gold">
                <span className="font-display text-xl font-extrabold text-accent-foreground">G</span>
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
            <div className="mt-6 flex gap-2">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Instagram, label: "Instagram" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-foreground/[0.04] text-primary-foreground/40 transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:shadow-gold hover:scale-105"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-accent">
              <div className="h-px w-4 bg-accent/50" />
              দ্রুত লিংক
            </h4>
            <div className="space-y-3">
              {[
                { label: "হোম", href: "/" },
                { label: "সমস্ত প্রোডাক্ট", href: "/products" },
                { label: "ব্লগ/টিপস", href: "/blog" },
                { label: "যোগাযোগ", href: "#contact" },
              ].map((item) => (
                <a key={item.label} href={item.href} className="group flex items-center gap-2 text-sm text-primary-foreground/40 transition-colors hover:text-accent">
                  <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-3" />
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-accent">
              <div className="h-px w-4 bg-accent/50" />
              যোগাযোগ
            </h4>
            <div className="space-y-3">
              <a href={`tel:${phone}`} className="flex items-center gap-3 text-sm text-primary-foreground/40 hover:text-accent transition-colors">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-foreground/[0.04]">
                  <Phone className="h-3.5 w-3.5" />
                </div>
                {phone}
              </a>
              <a href={`mailto:${email}`} className="flex items-center gap-3 text-sm text-primary-foreground/40 hover:text-accent transition-colors">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-foreground/[0.04]">
                  <Mail className="h-3.5 w-3.5" />
                </div>
                {email}
              </a>
              <div className="flex items-start gap-3 text-sm text-primary-foreground/40">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/[0.04]">
                  <MapPin className="h-3.5 w-3.5" />
                </div>
                {address}
              </div>
            </div>

            {/* Payment */}
            <div className="mt-8">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-primary-foreground/20">পেমেন্ট মেথড</p>
              <div className="flex flex-wrap gap-2">
                {["ক্যাশ অন ডেলিভারি", "bKash", "Nagad"].map((pm) => (
                  <span key={pm} className="rounded-lg border border-primary-foreground/[0.06] bg-primary-foreground/[0.03] px-3.5 py-2 text-[10px] font-medium text-primary-foreground/35 transition-colors hover:border-accent/20 hover:text-accent/60">
                    {pm}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/[0.06] pt-7 md:flex-row">
          <p className="flex items-center gap-1 text-xs text-primary-foreground/25">
            © {new Date().getFullYear()} GadgetGram. সর্বস্বত্ব সংরক্ষিত। Made with <Heart className="h-3 w-3 text-destructive/50" /> in BD
          </p>
          <button
            onClick={scrollToTop}
            className="group flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/[0.05] text-primary-foreground/30 transition-all hover:bg-accent hover:text-accent-foreground hover:shadow-gold hover:scale-105"
            title="উপরে যান"
          >
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
