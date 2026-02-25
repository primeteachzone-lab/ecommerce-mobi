import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, MessageCircle, ShoppingCart, User, Watch, Headphones, BatteryCharging, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, getWhatsAppLink, products } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useCustomer } from "@/context/CustomerContext";

const iconMap: Record<string, React.ElementType> = { Watch, Headphones, BatteryCharging, Home };

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, setIsOpen } = useCart();
  const { user, profile } = useCustomer();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getCatCount = (catId: string) => products.filter(p => p.category === catId).length;

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-500 ${
      scrolled
        ? "border-b border-border/20 bg-background/80 shadow-[0_4px_30px_-4px_hsl(var(--primary)/0.08)] backdrop-blur-2xl backdrop-saturate-150"
        : "bg-transparent"
    }`}>
      <div className="container flex h-16 items-center justify-between md:h-[76px]">
        {/* Logo + Tagline */}
        <a href="/" className="group flex items-center gap-2.5">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-premium transition-all duration-300 group-hover:scale-105 group-hover:shadow-gold">
            <span className="font-display text-lg font-extrabold text-accent">G</span>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl font-extrabold tracking-tight text-foreground md:text-2xl">
              Gadget<span className="text-accent">Gram</span>
            </span>
            <span className="hidden text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground/60 md:block">
              প্রিমিয়াম গ্যাজেট স্টোর
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-0.5 md:flex">
          {[
            { label: "হোম", href: "/" },
            { label: "সমস্ত প্রোডাক্ট", href: "/products" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group relative rounded-lg px-4 py-2 text-sm font-medium text-foreground/60 transition-all duration-200 hover:text-foreground"
            >
              {item.label}
              <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-accent/80 via-accent to-accent/80 transition-all duration-300 group-hover:w-6" />
            </a>
          ))}
          <div className="relative" onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
            <button className="group relative flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium text-foreground/60 transition-colors hover:text-foreground">
              ক্যাটাগরি <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${catOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {catOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-full mt-2 w-64 overflow-hidden rounded-2xl border border-border/40 bg-popover/95 p-2 shadow-premium-lg backdrop-blur-xl"
                >
                  {categories.map((c) => {
                    const Icon = iconMap[c.icon];
                    const count = getCatCount(c.id);
                    return (
                      <a key={c.id} href="#products" className="group/item flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-popover-foreground transition-all duration-200 hover:bg-accent/10 hover:pl-4">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-all duration-200 group-hover/item:bg-accent/15 group-hover/item:text-accent">
                          {Icon && <Icon className="h-4 w-4" />}
                        </span>
                        <span className="flex-1">{c.name}</span>
                        <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
                          {count}
                        </span>
                      </a>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <a href="/blog" className="group relative rounded-lg px-4 py-2 text-sm font-medium text-foreground/60 transition-colors hover:text-foreground">
            ব্লগ/টিপস
            <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-accent/80 via-accent to-accent/80 transition-all duration-300 group-hover:w-6" />
          </a>
          <a href="#contact" className="group relative rounded-lg px-4 py-2 text-sm font-medium text-foreground/60 transition-colors hover:text-foreground">
            যোগাযোগ
            <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-accent/80 via-accent to-accent/80 transition-all duration-300 group-hover:w-6" />
          </a>
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-1.5">
          <a
            href={user ? "/account" : "/login"}
            className="flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 hover:bg-secondary"
            title={user ? (profile?.full_name || "অ্যাকাউন্ট") : "লগইন"}
          >
            <User className={`h-5 w-5 ${user ? "text-accent" : "text-foreground/70"}`} />
          </a>
          <button
            onClick={() => setIsOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 hover:bg-secondary"
          >
            <ShoppingCart className="h-5 w-5 text-foreground/70" />
            {totalItems > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground shadow-gold"
              >
                {totalItems}
              </motion.span>
            )}
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-xl transition-colors hover:bg-secondary md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border/30 bg-background/95 backdrop-blur-2xl md:hidden"
          >
            <nav className="container flex flex-col gap-1 py-4">
              <a href="/" className="rounded-xl px-4 py-3 text-sm font-semibold text-foreground hover:bg-secondary">হোম</a>
              <a href="/products" className="rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground">সমস্ত প্রোডাক্ট</a>
              <div className="pl-2">
                <p className="px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground/50">ক্যাটাগরি</p>
                {categories.map((c) => {
                  const Icon = iconMap[c.icon];
                  return (
                    <a key={c.id} href="#products" className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground">
                      {Icon && <Icon className="h-4 w-4" />}
                      <span className="flex-1">{c.name}</span>
                      <span className="text-[10px] font-bold text-muted-foreground/50">{getCatCount(c.id)}</span>
                    </a>
                  );
                })}
              </div>
              <a href="/blog" className="rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground">ব্লগ/টিপস</a>
              <a href={user ? "/account" : "/login"} className="rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground">
                {user ? "👤 আমার অ্যাকাউন্ট" : "🔐 লগইন / রেজিস্ট্রেশন"}
              </a>
              <a href="#contact" className="rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground">যোগাযোগ</a>
              <div className="mt-3 border-t border-border/30 pt-4">
                <Button asChild className="w-full rounded-full bg-success font-semibold text-success-foreground hover:bg-success/90">
                  <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp এ যোগাযোগ করুন
                  </a>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
