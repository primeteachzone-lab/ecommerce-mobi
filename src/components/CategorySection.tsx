import { Watch, Headphones, BatteryCharging, Home, ArrowRight, Sparkles } from "lucide-react";
import { categories, products, type Category } from "@/data/products";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ElementType> = { Watch, Headphones, BatteryCharging, Home };

const catMeta: Record<string, { gradient: string; glow: string; emoji: string; accent: string }> = {
  smartwatch: {
    gradient: "from-blue-500/25 via-indigo-500/10 to-transparent",
    glow: "group-hover:shadow-[0_0_80px_-20px_rgba(59,130,246,0.25)]",
    accent: "bg-blue-500/15 text-blue-500 group-hover:bg-blue-500 group-hover:text-white",
    emoji: "⌚",
  },
  earphone: {
    gradient: "from-violet-500/25 via-purple-500/10 to-transparent",
    glow: "group-hover:shadow-[0_0_80px_-20px_rgba(139,92,246,0.25)]",
    accent: "bg-violet-500/15 text-violet-500 group-hover:bg-violet-500 group-hover:text-white",
    emoji: "🎧",
  },
  powerbank: {
    gradient: "from-emerald-500/25 via-teal-500/10 to-transparent",
    glow: "group-hover:shadow-[0_0_80px_-20px_rgba(16,185,129,0.25)]",
    accent: "bg-emerald-500/15 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white",
    emoji: "🔋",
  },
  smarthome: {
    gradient: "from-orange-500/25 via-amber-500/10 to-transparent",
    glow: "group-hover:shadow-[0_0_80px_-20px_rgba(249,115,22,0.25)]",
    accent: "bg-orange-500/15 text-orange-500 group-hover:bg-orange-500 group-hover:text-white",
    emoji: "🏠",
  },
};

interface Props {
  onSelect: (cat: Category | null) => void;
  selected: Category | null;
}

const CategorySection = ({ onSelect, selected }: Props) => {
  const getCatCount = (catId: string) => products.filter((p) => p.category === catId).length;

  return (
    <section className="py-20 md:py-28">
      <div className="container">
        {/* Section header */}
        <div className="mb-14 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-4 flex items-center justify-center gap-2"
          >
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent" />
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
              ক্যাটাগরি
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl font-extrabold text-foreground md:text-4xl lg:text-5xl"
          >
            আপনার পছন্দের গ্যাজেট
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground/70"
          >
            সব ধরনের প্রিমিয়াম গ্যাজেট এক জায়গায়। আপনার পছন্দের ক্যাটাগরি বেছে নিন।
          </motion.p>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon];
            const isActive = selected === cat.id;
            const count = getCatCount(cat.id);
            const meta = catMeta[cat.id];
            return (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -12, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelect(isActive ? null : cat.id)}
                className={`group relative flex flex-col items-center gap-4 sm:gap-5 overflow-hidden rounded-3xl border p-7 sm:p-10 text-center transition-all duration-500 ${
                  isActive
                    ? "border-accent bg-accent/5 shadow-[0_0_60px_-10px_hsl(var(--accent)/0.3)]"
                    : `border-border/30 bg-card/80 backdrop-blur-sm hover:border-border/60 ${meta?.glow || ""}`
                }`}
              >
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-700 group-hover:opacity-100 ${
                    meta?.gradient || "from-accent/5 to-transparent"
                  }`}
                />

                {/* Emoji watermark — bigger, more dramatic */}
                <span className="absolute -right-4 -top-4 text-[100px] sm:text-[120px] opacity-[0.03] transition-all duration-700 group-hover:opacity-[0.08] group-hover:scale-110 group-hover:rotate-12 pointer-events-none select-none">
                  {meta?.emoji}
                </span>

                {/* Icon — with color-specific accent */}
                <div
                  className={`relative flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl transition-all duration-500 ${
                    isActive
                      ? "bg-accent text-accent-foreground shadow-[0_0_30px_hsl(var(--accent)/0.3)]"
                      : meta?.accent || "bg-secondary text-muted-foreground"
                  }`}
                >
                  <Icon className="h-7 w-7 sm:h-9 sm:w-9 transition-transform duration-500 group-hover:scale-110" />
                </div>

                {/* Text */}
                <div className="relative">
                  <h3 className="font-display text-base sm:text-lg font-bold text-card-foreground">{cat.name}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-muted-foreground/50">{count}টি প্রোডাক্ট</p>
                </div>

                {/* Arrow indicator */}
                <div className={`relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full transition-all duration-300 ${
                  isActive 
                    ? "bg-accent text-accent-foreground shadow-[0_0_15px_hsl(var(--accent)/0.4)]" 
                    : "bg-secondary/80 text-muted-foreground/30 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
                }`}>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
