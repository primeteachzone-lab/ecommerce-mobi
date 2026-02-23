import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, MessageCircle, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, getWhatsAppLink } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, setIsOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
      scrolled
        ? "border-b border-border/50 bg-background/95 shadow-premium backdrop-blur-xl"
        : "bg-transparent"
    }`}>
      <div className="container flex h-16 items-center justify-between md:h-20">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <span className="font-display text-lg font-extrabold text-accent">G</span>
          </div>
          <span className="font-display text-xl font-extrabold tracking-tight text-foreground md:text-2xl">
            Gadget<span className="text-accent">Gram</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {[
            { label: "হোম", href: "/" },
            { label: "সমস্ত প্রোডাক্ট", href: "/products" },
          ].map((item) => (
            <a key={item.label} href={item.href} className="rounded-lg px-4 py-2 text-sm font-medium text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground">
              {item.label}
            </a>
          ))}
          <div className="relative" onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
            <button className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground">
              ক্যাটাগরি <ChevronDown className={`h-3.5 w-3.5 transition-transform ${catOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {catOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full mt-1 w-56 overflow-hidden rounded-xl border bg-popover p-1.5 shadow-premium-lg"
                >
                  {categories.map((c) => (
                    <a key={c.id} href="#products" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-popover-foreground transition-colors hover:bg-accent/10 hover:text-accent">
                      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-secondary text-muted-foreground">
                        {c.name.charAt(0)}
                      </span>
                      {c.name}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <a href="/blog" className="rounded-lg px-4 py-2 text-sm font-medium text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground">ব্লগ/টিপস</a>
          <a href="#contact" className="rounded-lg px-4 py-2 text-sm font-medium text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground">যোগাযোগ</a>
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-secondary"
          >
            <ShoppingCart className="h-5 w-5 text-foreground" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground shadow-sm">
                {totalItems}
              </span>
            )}
          </button>
          <Button asChild size="sm" className="hidden rounded-full bg-success px-5 text-success-foreground shadow-md transition-all hover:bg-success/90 hover:shadow-lg sm:inline-flex">
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-1.5 h-4 w-4" /> WhatsApp
            </a>
          </Button>
          <button className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-secondary md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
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
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t bg-background md:hidden"
          >
            <nav className="container flex flex-col gap-1 py-4">
              <a href="#" className="rounded-lg px-3 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary">হোম</a>
              <a href="#products" className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary">সমস্ত প্রোডাক্ট</a>
              <div className="pl-2">
                <p className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">ক্যাটাগরি</p>
                {categories.map((c) => (
                  <a key={c.id} href="#products" className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-secondary">{c.name}</a>
                ))}
              </div>
              <a href="/blog" className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary">ব্লগ/টিপস</a>
              <a href="#contact" className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary">যোগাযোগ</a>
              <div className="mt-2 border-t pt-3">
                <Button asChild className="w-full rounded-full bg-success text-success-foreground hover:bg-success/90">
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
