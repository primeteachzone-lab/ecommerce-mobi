import { useState, useEffect } from "react";
import { products, formatPrice } from "@/data/products";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Flame, Clock, ArrowRight, Tag, Star, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const FlashSaleSection = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const saleProducts = products.filter((p) => p.originalPrice);

  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      const diff = end.getTime() - now.getTime();
      setTimeLeft({
        hours: Math.floor(diff / (1000 * 60 * 60)),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  if (saleProducts.length === 0) return null;

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-destructive/[0.03] via-background to-accent/[0.02]" />
      <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-destructive/[0.04] blur-[140px]" />
      <div className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-accent/[0.04] blur-[120px]" />

      <div className="container relative">
        {/* Header - centered */}
        <div className="mb-14 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10"
            >
              <div className="absolute inset-0 rounded-2xl bg-destructive/5 animate-ping" style={{ animationDuration: '2s' }} />
              <Flame className="h-7 w-7 text-destructive" />
            </motion.div>
          </motion.div>

          <div className="flex items-center justify-center gap-3">
            <h2 className="font-display text-3xl font-extrabold text-foreground md:text-4xl lg:text-5xl">ফ্ল্যাশ সেল</h2>
            <motion.span
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="flex items-center gap-1.5 rounded-full bg-destructive px-3.5 py-1.5 text-[10px] font-bold text-destructive-foreground"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-destructive-foreground animate-ping" />
              LIVE
            </motion.span>
          </div>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground/60">সীমিত সময়ের জন্য বিশেষ ছাড়!</p>

          {/* Countdown - centered, larger */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-border/30 bg-card/80 px-6 py-4 backdrop-blur-sm shadow-premium">
            <Clock className="h-5 w-5 text-destructive/50" />
            {[
              { value: timeLeft.hours, label: "ঘণ্টা" },
              { value: timeLeft.minutes, label: "মিনিট" },
              { value: timeLeft.seconds, label: "সেকেন্ড" },
            ].map(({ value, label }, i) => (
              <div key={label} className="flex items-center gap-3">
                <div className="flex flex-col items-center">
                  <motion.span
                    key={value}
                    initial={{ scale: 1.15, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary font-display text-xl font-extrabold text-primary-foreground shadow-md"
                  >
                    {String(value).padStart(2, "0")}
                  </motion.span>
                  <span className="mt-1.5 text-[9px] font-medium text-muted-foreground/40">{label}</span>
                </div>
                {i < 2 && <span className="mb-5 text-xl font-bold text-destructive/25">:</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Products — horizontal scroll with larger cards */}
        <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory">
          {saleProducts.map((product, i) => {
            const discount = Math.round((1 - product.price / product.originalPrice!) * 100);
            const saved = product.originalPrice! - product.price;
            // Fake stock percentage for visual effect
            const stockPercent = Math.min(Math.max(20, 100 - discount * 1.5), 85);
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -10 }}
                className="group w-80 shrink-0 cursor-pointer snap-start overflow-hidden rounded-3xl border border-border/30 bg-card transition-all duration-500 hover:shadow-[0_25px_70px_-15px_hsl(var(--primary)/0.15)] hover:border-destructive/20"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-105"
                    loading="lazy"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  {/* Discount badge */}
                  <span className="absolute left-3 top-3 rounded-xl bg-destructive px-3.5 py-2 text-xs font-bold text-destructive-foreground shadow-lg">
                    -{discount}%
                  </span>
                  {/* Save badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-xl bg-background/90 px-3 py-2 backdrop-blur-sm shadow-sm">
                    <Tag className="h-3 w-3 text-success" />
                    <span className="text-[11px] font-bold text-success">সেভ {formatPrice(saved)}</span>
                  </div>
                  {/* Quick add button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                      toast.success(`${product.name} কার্টে যোগ হয়েছে`);
                    }}
                    className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground shadow-gold opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-110"
                  >
                    <ShoppingBag className="h-4 w-4" />
                  </button>
                </div>
                <div className="p-6">
                  {/* Rating */}
                  <div className="mb-2.5 flex items-center gap-1.5">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star key={si} className={`h-3 w-3 ${si < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"}`} />
                    ))}
                    <span className="ml-1 text-[11px] font-bold text-foreground/60">{product.rating}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-card-foreground line-clamp-1">{product.name}</h3>
                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="font-display text-2xl font-extrabold text-foreground">{formatPrice(product.price)}</span>
                    <span className="text-sm text-muted-foreground/35 line-through">{formatPrice(product.originalPrice!)}</span>
                  </div>
                  {/* Stock progress bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-semibold text-muted-foreground/50">স্টক সীমিত</span>
                      <span className="text-[10px] font-bold text-destructive/70">{100 - Math.round(stockPercent)}% বিক্রি হয়েছে</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${100 - stockPercent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: i * 0.1, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-destructive/70 to-destructive"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View all */}
        <div className="mt-14 flex justify-center">
          <Button
            variant="outline"
            className="group rounded-full border-border/40 px-10 py-6 text-sm font-semibold text-foreground hover:border-destructive/30 hover:text-destructive hover:shadow-premium transition-all duration-300"
            onClick={() => navigate("/products")}
          >
            সব অফার দেখুন
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FlashSaleSection;
