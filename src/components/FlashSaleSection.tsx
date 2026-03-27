import { useState, useEffect } from "react";
import { products, formatPrice } from "@/data/products";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Flame, Clock, ArrowRight, Tag } from "lucide-react";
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
    <section className="relative overflow-hidden bg-secondary/50 py-20 md:py-28">
      {/* Decorative background */}
      <div className="absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-destructive/5 blur-[120px]" />
      <div className="absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-accent/5 blur-[120px]" />
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: "radial-gradient(circle, hsl(var(--destructive)) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />

      <div className="container relative">
        {/* Header row */}
        <div className="mb-12 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 shadow-[0_0_25px_hsl(0_84%_60%/0.15)]"
            >
              <Flame className="h-7 w-7 text-destructive" />
            </motion.div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-2xl font-extrabold text-foreground md:text-3xl">ফ্ল্যাশ সেল</h2>
                <motion.span
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="rounded-full bg-destructive/10 px-2 py-0.5 text-[9px] font-bold text-destructive"
                >
                  LIVE
                </motion.span>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">সীমিত সময়ের জন্য বিশেষ ছাড়!</p>
            </div>
          </div>

          {/* Countdown */}
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground/50" />
            <span className="mr-1 text-xs text-muted-foreground/50">শেষ হতে বাকি:</span>
            {[
              { value: timeLeft.hours, label: "ঘণ্টা" },
              { value: timeLeft.minutes, label: "মিনিট" },
              { value: timeLeft.seconds, label: "সেকেন্ড" },
            ].map(({ value, label }, i) => (
              <div key={label} className="flex items-center gap-2">
                <div className="flex flex-col items-center">
                  <motion.span
                    key={value}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary font-display text-lg font-extrabold text-primary-foreground shadow-premium"
                  >
                    {String(value).padStart(2, "0")}
                  </motion.span>
                  <span className="mt-1 text-[9px] font-medium text-muted-foreground/50">{label}</span>
                </div>
                {i < 2 && <span className="mb-4 text-lg font-bold text-muted-foreground/20">:</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Products — horizontal scroll */}
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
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
                whileHover={{ y: -6 }}
                className="w-64 shrink-0 cursor-pointer snap-start overflow-hidden rounded-2xl border border-border/40 bg-card transition-all duration-500 hover:shadow-[0_16px_64px_-12px_hsl(var(--primary)/0.12)] hover:border-destructive/20"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <div className="relative aspect-square overflow-hidden bg-secondary">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                    loading="lazy"
                  />
                  {/* Discount badge */}
                  <span className="absolute left-3 top-3 rounded-lg bg-destructive px-2.5 py-1 text-[11px] font-bold text-destructive-foreground shadow-md">
                    -{discount}%
                  </span>
                  {/* Save badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-lg bg-background/90 px-2 py-1 backdrop-blur-sm">
                    <Tag className="h-3 w-3 text-success" />
                    <span className="text-[10px] font-bold text-success">সেভ {formatPrice(saved)}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-sm font-bold text-card-foreground line-clamp-1">{product.name}</h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-lg font-extrabold text-foreground">{formatPrice(product.price)}</span>
                    <span className="text-xs text-muted-foreground/50 line-through">{formatPrice(product.originalPrice!)}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View all */}
        <div className="mt-10 flex justify-center">
          <Button
            variant="outline"
            className="group rounded-full border-border/50 px-8 py-5 text-sm font-semibold text-foreground hover:border-destructive/30 hover:text-destructive transition-all duration-300"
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
