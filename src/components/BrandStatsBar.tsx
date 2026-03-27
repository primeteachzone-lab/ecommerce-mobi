import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Package, Users, Star, Award } from "lucide-react";

const stats = [
  { icon: Package, value: 5000, suffix: "+", label: "প্রোডাক্ট ডেলিভার্ড", emoji: "📦", gradient: "from-blue-500/20 to-blue-500/5", iconColor: "text-blue-500" },
  { icon: Users, value: 3500, suffix: "+", label: "সন্তুষ্ট কাস্টমার", emoji: "👥", gradient: "from-emerald-500/20 to-emerald-500/5", iconColor: "text-emerald-500" },
  { icon: Star, value: 4.9, suffix: "/5", label: "গড় রেটিং", decimals: 1, emoji: "⭐", gradient: "from-accent/20 to-accent/5", iconColor: "text-accent" },
  { icon: Award, value: 100, suffix: "%", label: "অরিজিনাল গ্যারান্টি", emoji: "🏆", gradient: "from-violet-500/20 to-violet-500/5", iconColor: "text-violet-500" },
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
    <span ref={ref} className="font-display text-3xl font-black text-foreground md:text-4xl lg:text-5xl">
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString()}{suffix}
    </span>
  );
}

const BrandStatsBar = () => {
  return (
    <section className="relative overflow-hidden border-y border-border/10 bg-card/30 py-16 md:py-20">
      {/* Accent glow lines */}
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      <div className="absolute left-1/2 bottom-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      {/* Background glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-60 w-60 rounded-full bg-accent/[0.04] blur-[120px]" />

      <div className="container relative">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative flex flex-col items-center text-center rounded-3xl border border-border/20 bg-card/50 backdrop-blur-sm p-6 md:p-8 transition-all duration-500 hover:border-accent/15 hover:shadow-[0_20px_60px_-15px_hsl(var(--accent)/0.1)]"
            >
              {/* Emoji watermark */}
              <span className="absolute right-3 top-3 text-3xl opacity-[0.06] transition-opacity group-hover:opacity-[0.12]">{stat.emoji}</span>
              
              <div className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.gradient} transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg`}>
                <stat.icon className={`h-7 w-7 ${stat.iconColor}`} />
              </div>
              <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
              <span className="mt-2 text-xs font-medium text-muted-foreground">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandStatsBar;
