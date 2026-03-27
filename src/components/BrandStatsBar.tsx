import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Package, Users, Star, Award } from "lucide-react";

const stats = [
  { icon: Package, value: 5000, suffix: "+", label: "প্রোডাক্ট ডেলিভার্ড", color: "from-blue-500/15 to-blue-500/5" },
  { icon: Users, value: 3500, suffix: "+", label: "সন্তুষ্ট কাস্টমার", color: "from-emerald-500/15 to-emerald-500/5" },
  { icon: Star, value: 4.9, suffix: "/5", label: "গড় রেটিং", decimals: 1, color: "from-accent/15 to-accent/5" },
  { icon: Award, value: 100, suffix: "%", label: "অরিজিনাল গ্যারান্টি", color: "from-violet-500/15 to-violet-500/5" },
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
    <section className="relative overflow-hidden border-y border-border/20 bg-card/50 py-14 md:py-18">
      {/* Accent glow lines */}
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      <div className="absolute left-1/2 bottom-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      {/* Background decoration */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-40 w-40 rounded-full bg-accent/[0.03] blur-[80px]" />

      <div className="container relative">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col items-center text-center"
            >
              <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.color} transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg`}>
                <stat.icon className="h-6 w-6 text-foreground/70" />
              </div>
              <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
              <span className="mt-1.5 text-xs font-medium text-muted-foreground">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandStatsBar;
