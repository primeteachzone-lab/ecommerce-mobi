import { useState } from "react";
import { Menu, X, ChevronDown, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, getWhatsAppLink } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between md:h-20">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-primary md:text-2xl">
            Gadget<span className="text-accent">Gram</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#" className="text-sm font-medium text-foreground transition-colors hover:text-accent">হোম</a>
          <a href="#products" className="text-sm font-medium text-muted-foreground transition-colors hover:text-accent">সমস্ত প্রোডাক্ট</a>
          <div className="relative" onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
            <button className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-accent">
              ক্যাটাগরি <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <AnimatePresence>
              {catOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute left-0 top-full mt-2 w-52 rounded-lg border bg-popover p-2 shadow-lg"
                >
                  {categories.map((c) => (
                    <a key={c.id} href={`#products`} className="block rounded-md px-3 py-2 text-sm text-popover-foreground transition-colors hover:bg-accent/10">
                      {c.name}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <a href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-accent">ব্লগ/টিপস</a>
          <a href="#contact" className="text-sm font-medium text-muted-foreground transition-colors hover:text-accent">যোগাযোগ</a>
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Button asChild className="hidden bg-success text-success-foreground hover:bg-success/90 sm:inline-flex">
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" /> WhatsApp এ যোগাযোগ করুন
            </a>
          </Button>
          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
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
            className="overflow-hidden border-t md:hidden"
          >
            <nav className="container flex flex-col gap-3 py-4">
              <a href="#" className="text-sm font-medium">হোম</a>
              <a href="#products" className="text-sm font-medium text-muted-foreground">সমস্ত প্রোডাক্ট</a>
              {categories.map((c) => (
                <a key={c.id} href="#products" className="pl-4 text-sm text-muted-foreground">{c.name}</a>
              ))}
              <a href="#" className="text-sm font-medium text-muted-foreground">ব্লগ/টিপস</a>
              <a href="#contact" className="text-sm font-medium text-muted-foreground">যোগাযোগ</a>
              <Button asChild className="mt-2 bg-success text-success-foreground hover:bg-success/90">
                <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" /> WhatsApp এ যোগাযোগ করুন
                </a>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
