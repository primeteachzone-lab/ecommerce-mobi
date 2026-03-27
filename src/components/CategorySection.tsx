import { Watch, Headphones, BatteryCharging, Home, ArrowRight } from "lucide-react";
import { categories, products, type Category } from "@/data/products";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ElementType> = { Watch, Headphones, BatteryCharging, Home };

const catGradients: Record<string, string> = {
  smartwatch: "from-blue-500/15 to-indigo-500/5",
  earphone: "from-violet-500/15 to-purple-500/5",
  powerbank: "from-emerald-500/15 to-teal-500/5",
  smarthome: "from-orange-500/15 to-amber-500/5",
};

const catBorderColors: Record<string, string> = {
  smartwatch: "group-hover:border-blue-500/30",
  earphone: "group-hover:border-violet-500/30",
  powerbank: "group-hover:border-emerald-500/30",
  smarthome: "group-hover:border-orange-500/30",
};

const catIconBg: Record<string, string> = {
  smartwatch: "group-hover:bg-blue-500/15 group-hover:text-blue-500 group-hover:shadow-[0_0_20px_hsl(217_90%_60%/0.2)]",
  earphone: "group-hover:bg-violet-500/15 group-hover:text-violet-500 group-hover:shadow-[0_0_20px_hsl(270_70%_60%/0.2)]",
  powerbank: "group-hover:bg-emerald-500/15 group-hover:text-emerald-500 group-hover:shadow-[0_0_20px_hsl(152_60%_50%/0.2)]",
  smarthome: "group-hover:bg-orange-500/15 group-hover:text-orange-500 group-hover:shadow-[0_0_20px_hsl(30_90%_55%/0.2)]",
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
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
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
            return (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect(isActive ? null : cat.id)}
                className={`group relative flex items-center gap-5 overflow-hidden rounded-2xl border p-6 text-left transition-all duration-500 ${
                  isActive
                    ? "border-accent bg-accent/5 shadow-gold"
                    : `border-border/40 bg-card hover:shadow-card-hover ${catBorderColors[cat.id] || "hover:border-border/60"}`
                }`}
              >
                {/* Background gradient on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
                    catGradients[cat.id] || "from-accent/5 to-transparent"
                  }`}
                />

                {/* Icon */}
                <div
                  className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-all duration-400 ${
                    isActive
                      ? "bg-accent text-accent-foreground shadow-gold"
                      : `bg-secondary text-muted-foreground ${catIconBg[cat.id] || "group-hover:bg-accent/10 group-hover:text-accent"}`
                  }`}
                >
                  <Icon className="h-6 w-6 transition-transform duration-500 group-hover:scale-110" />
                </div>

                {/* Text */}
                <div className="relative flex-1 min-w-0">
                  <h3 className="font-display text-base font-bold text-card-foreground">{cat.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground/60">{count}টি প্রোডাক্ট</p>
                </div>

                {/* Arrow */}
                <ArrowRight
                  className={`relative h-4 w-4 shrink-0 transition-all duration-300 ${
                    isActive ? "text-accent translate-x-0" : "text-muted-foreground/30 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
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
