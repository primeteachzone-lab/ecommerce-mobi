import { Watch, Headphones, BatteryCharging, Home, ArrowRight } from "lucide-react";
import { categories, type Category } from "@/data/products";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ElementType> = {
  Watch, Headphones, BatteryCharging, Home,
};

interface Props {
  onSelect: (cat: Category | null) => void;
  selected: Category | null;
}

const CategorySection = ({ onSelect, selected }: Props) => {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent"
          >
            ক্যাটাগরি
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-5xl"
          >
            আপনার পছন্দের গ্যাজেট খুঁজুন
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-3 text-base text-muted-foreground"
          >
            সব ধরনের প্রিমিয়াম গ্যাজেট এখানে পাবেন
          </motion.p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon];
            const isActive = selected === cat.id;
            return (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                onClick={() => onSelect(isActive ? null : cat.id)}
                className={`group relative flex flex-col items-center gap-4 overflow-hidden rounded-2xl border-2 p-6 transition-all duration-300 md:p-10 ${
                  isActive
                    ? "border-accent bg-accent/5 shadow-gold"
                    : "border-transparent bg-card shadow-premium hover:border-accent/20 hover:shadow-premium-lg"
                }`}
              >
                {/* Decorative gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br transition-opacity duration-300 ${
                  isActive ? "from-accent/10 to-transparent opacity-100" : "from-accent/5 to-transparent opacity-0 group-hover:opacity-100"
                }`} />

                <div className={`relative flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 ${
                  isActive
                    ? "bg-accent text-accent-foreground shadow-gold"
                    : "bg-secondary text-muted-foreground group-hover:bg-accent/10 group-hover:text-accent"
                }`}>
                  <Icon className="h-7 w-7" />
                </div>
                <span className="relative font-bengali text-sm font-bold text-card-foreground md:text-base">{cat.name}</span>
                <span className={`relative flex items-center gap-1 text-xs font-medium transition-colors ${
                  isActive ? "text-accent" : "text-muted-foreground group-hover:text-accent"
                }`}>
                  {isActive ? "সব দেখুন" : "ব্রাউজ করুন"}
                  <ArrowRight className="h-3 w-3" />
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
