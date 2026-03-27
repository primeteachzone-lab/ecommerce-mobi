import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Package, Users, Star, Award } from "lucide-react";

const stats = [
  { icon: Package, value: 5000, suffix: "+", label: "প্রোডাক্ট ডেলিভার্ড" },
  { icon: Users, value: 3500, suffix: "+", label: "সন্তুষ্ট কাস্টমার" },
  { icon: Star, value: 4.9, suffix: "/5", label: "গড় রেটিং", decimals: 1 },
  { icon: Award, value: 100, suffix: "%", label: "অরিজিনাল গ্যারান্টি" },
];

function AnimatedCounter({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-3xl font-black text-foreground md:text-4xl">
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString()}{suffix}
    </span>
  );
}

const BrandStatsBar = () => {
  return (
    <section className="relative border-y border-border/30 bg-card/50 py-14 md:py-16">
      {/* Subtle accent glow */}
      <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute left-1/2 bottom-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="container">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <stat.icon className="h-5 w-5" />
              </div>
              <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
              <span className="mt-1 text-xs text-muted-foreground">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandStatsBar;
