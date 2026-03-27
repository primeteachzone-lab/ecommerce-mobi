import { useState, useEffect } from "react";
import { products, formatPrice } from "@/data/products";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Flame, Clock, ArrowRight, Tag, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const FlashSaleSection = () => {
  const navigate = useNavigate();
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
      {/* Full-width gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-destructive/[0.03] via-background to-accent/[0.02]" />
      {/* Decorative blobs */}
      <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-destructive/[0.04] blur-[140px]" />
      <div className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-accent/[0.04] blur-[120px]" />

      <div className="container relative">
        {/* Header row */}
        <div className="mb-12 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <motion.div
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10"
            >
              <div className="absolute inset-0 rounded-2xl bg-destructive/5 animate-ping" style={{ animationDuration: '2s' }} />
              <Flame className="h-8 w-8 text-destructive" />
            </motion.div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="font-display text-2xl font-extrabold text-foreground md:text-3xl lg:text-4xl">ফ্ল্যাশ সেল</h2>
                <motion.span
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="flex items-center gap-1 rounded-full bg-destructive px-3 py-1 text-[10px] font-bold text-destructive-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-destructive-foreground animate-ping" />
                  LIVE
                </motion.span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">সীমিত সময়ের জন্য বিশেষ ছাড়!</p>
            </div>
          </div>

          {/* Countdown - enhanced */}
          <div className="flex items-center gap-3 rounded-2xl border border-border/30 bg-card/80 px-5 py-3 backdrop-blur-sm shadow-premium">
            <Clock className="h-4 w-4 text-destructive/60" />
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
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary font-display text-lg font-extrabold text-primary-foreground shadow-md"
                  >
                    {String(value).padStart(2, "0")}
                  </motion.span>
                  <span className="mt-1 text-[9px] font-medium text-muted-foreground/50">{label}</span>
                </div>
                {i < 2 && <span className="mb-4 text-xl font-bold text-destructive/30">:</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Products — horizontal scroll */}
        <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
          {saleProducts.map((product, i) => {
            const discount = Math.round((1 - product.price / product.originalPrice!) * 100);
            const saved = product.originalPrice! - product.price;
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="w-72 shrink-0 cursor-pointer snap-start overflow-hidden rounded-2xl border border-border/30 bg-card transition-all duration-500 hover:shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.15)] hover:border-destructive/20"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                    loading="lazy"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  {/* Discount badge */}
                  <span className="absolute left-3 top-3 rounded-lg bg-destructive px-3 py-1.5 text-xs font-bold text-destructive-foreground shadow-md">
                    -{discount}%
                  </span>
                  {/* Save badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-background/90 px-2.5 py-1.5 backdrop-blur-sm shadow-sm">
                    <Tag className="h-3 w-3 text-success" />
                    <span className="text-[11px] font-bold text-success">সেভ {formatPrice(saved)}</span>
                  </div>
                </div>
                <div className="p-5">
                  {/* Rating */}
                  <div className="mb-2 flex items-center gap-1">
                    <Star className="h-3 w-3 fill-accent text-accent" />
                    <span className="text-[11px] font-bold text-foreground/70">{product.rating}</span>
                  </div>
                  <h3 className="font-display text-sm font-bold text-card-foreground line-clamp-1">{product.name}</h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-xl font-extrabold text-foreground">{formatPrice(product.price)}</span>
                    <span className="text-xs text-muted-foreground/40 line-through">{formatPrice(product.originalPrice!)}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View all */}
        <div className="mt-12 flex justify-center">
          <Button
            variant="outline"
            className="group rounded-full border-border/40 px-8 py-5 text-sm font-semibold text-foreground hover:border-destructive/30 hover:text-destructive hover:shadow-premium transition-all duration-300"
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
