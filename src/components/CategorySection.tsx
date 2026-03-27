import { Watch, Headphones, BatteryCharging, Home, ArrowRight } from "lucide-react";
import { categories, products, type Category } from "@/data/products";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ElementType> = { Watch, Headphones, BatteryCharging, Home };

const catColors: Record<string, { bg: string; border: string; icon: string; glow: string }> = {
  smartwatch: {
    bg: "from-blue-500/15 to-indigo-500/5",
    border: "group-hover:border-blue-400/30",
    icon: "group-hover:bg-blue-500/15 group-hover:text-blue-500",
    glow: "group-hover:shadow-[0_8px_30px_-8px_rgba(59,130,246,0.2)]",
  },
  earphone: {
    bg: "from-violet-500/15 to-purple-500/5",
    border: "group-hover:border-violet-400/30",
    icon: "group-hover:bg-violet-500/15 group-hover:text-violet-500",
    glow: "group-hover:shadow-[0_8px_30px_-8px_rgba(139,92,246,0.2)]",
  },
  powerbank: {
    bg: "from-emerald-500/15 to-teal-500/5",
    border: "group-hover:border-emerald-400/30",
    icon: "group-hover:bg-emerald-500/15 group-hover:text-emerald-500",
    glow: "group-hover:shadow-[0_8px_30px_-8px_rgba(16,185,129,0.2)]",
  },
  smarthome: {
    bg: "from-orange-500/15 to-amber-500/5",
    border: "group-hover:border-orange-400/30",
    icon: "group-hover:bg-orange-500/15 group-hover:text-orange-500",
    glow: "group-hover:shadow-[0_8px_30px_-8px_rgba(249,115,22,0.2)]",
  },
};

interface Props {
  onSelect: (cat: Category | null) => void;
  selected: Category | null;
}

const CategorySection = ({ onSelect, selected }: Props) => {
  const getCatCount = (catId: string) => products.filter((p) => p.category === catId).length;

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        {/* Section header */}
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-3 flex items-center gap-2"
            >
              <div className="h-px w-8 bg-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
                ক্যাটাগরি
              </span>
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
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-sm text-sm text-muted-foreground md:text-right"
          >
            সব ধরনের প্রিমিয়াম গ্যাজেট এক জায়গায়। আপনার পছন্দের ক্যাটাগরি বেছে নিন।
          </motion.p>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon];
            const isActive = selected === cat.id;
            const count = getCatCount(cat.id);
            const colors = catColors[cat.id];
            return (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelect(isActive ? null : cat.id)}
                className={`group relative flex flex-col items-center gap-4 overflow-hidden rounded-2xl border p-8 text-center transition-all duration-500 ${
                  isActive
                    ? "border-accent bg-accent/5 shadow-gold"
                    : `border-border/40 bg-card ${colors?.border || "hover:border-border/60"} ${colors?.glow || "hover:shadow-card-hover"}`
                }`}
              >
                {/* Background gradient on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
                    colors?.bg || "from-accent/5 to-transparent"
                  }`}
                />

                {/* Icon */}
                <div
                  className={`relative flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-500 ${
                    isActive
                      ? "bg-accent text-accent-foreground shadow-gold"
                      : `bg-secondary text-muted-foreground ${colors?.icon || "group-hover:bg-accent/10 group-hover:text-accent"}`
                  }`}
                >
                  <Icon className="h-7 w-7 transition-transform duration-500 group-hover:scale-110" />
                </div>

                {/* Text */}
                <div className="relative">
                  <h3 className="font-display text-base font-bold text-card-foreground">{cat.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground/60">{count}টি প্রোডাক্ট</p>
                </div>

                {/* Arrow indicator */}
                <ArrowRight
                  className={`relative h-4 w-4 transition-all duration-300 ${
                    isActive ? "text-accent" : "text-muted-foreground/20 -translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                  }`}
                />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
