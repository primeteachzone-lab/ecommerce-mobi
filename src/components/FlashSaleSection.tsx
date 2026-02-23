import { useState, useEffect } from "react";
import { products, formatPrice } from "@/data/products";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Flame, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

const FlashSaleSection = () => {
  const navigate = useNavigate();
  const saleProducts = products.filter((p) => p.originalPrice);

  // Countdown: next midnight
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
    <section className="border-y bg-gradient-to-r from-destructive/5 via-background to-accent/5 py-12 md:py-16">
      <div className="container">
        <div className="mb-8 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <div className="mb-2 flex items-center justify-center gap-2 sm:justify-start">
              <Flame className="h-6 w-6 text-destructive" />
              <h2 className="font-display text-2xl font-extrabold text-foreground md:text-3xl">ফ্ল্যাশ সেল</h2>
            </div>
            <p className="font-bengali text-sm text-muted-foreground">সীমিত সময়ের জন্য বিশেষ ছাড়!</p>
          </div>

          {/* Countdown */}
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="font-bengali text-xs text-muted-foreground">শেষ হতে বাকি:</span>
            {[
              { value: timeLeft.hours, label: "ঘণ্টা" },
              { value: timeLeft.minutes, label: "মিনিট" },
              { value: timeLeft.seconds, label: "সেকেন্ড" },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col items-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary font-display text-lg font-extrabold text-primary-foreground">
                  {String(value).padStart(2, "0")}
                </span>
                <span className="mt-1 text-[10px] text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Products */}
        <div className="flex gap-5 overflow-x-auto pb-4" style={{ scrollSnapType: "x mandatory" }}>
          {saleProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="w-64 shrink-0 cursor-pointer overflow-hidden rounded-2xl border bg-card shadow-premium transition-all hover:shadow-premium-lg"
              style={{ scrollSnapAlign: "start" }}
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <div className="relative aspect-square overflow-hidden bg-secondary">
                <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 hover:scale-110" loading="lazy" />
                <span className="absolute left-3 top-3 rounded-full bg-destructive px-3 py-1 text-xs font-bold text-destructive-foreground shadow-md">
                  {Math.round((1 - product.price / product.originalPrice!) * 100)}% ছাড়
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-sm font-bold text-card-foreground line-clamp-1">{product.name}</h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-lg font-extrabold text-foreground">{formatPrice(product.price)}</span>
                  <span className="text-xs text-muted-foreground line-through">{formatPrice(product.originalPrice!)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlashSaleSection;
