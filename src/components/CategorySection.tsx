import { Watch, Headphones, BatteryCharging, Home } from "lucide-react";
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
    <section className="py-16 md:py-24">
      <div className="container">
        <h2 className="mb-2 text-center text-sm font-semibold uppercase tracking-widest text-accent">ক্যাটাগরি</h2>
        <p className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">আপনার পছন্দের গ্যাজেট খুঁজুন</p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon];
            const isActive = selected === cat.id;
            return (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => onSelect(isActive ? null : cat.id)}
                className={`group flex flex-col items-center gap-4 rounded-xl border p-6 transition-all md:p-8 ${
                  isActive
                    ? "border-accent bg-accent/10 shadow-lg shadow-accent/10"
                    : "border-border bg-card shadow-sm hover:border-accent/50 hover:shadow-md"
                }`}
              >
                <div className={`flex h-14 w-14 items-center justify-center rounded-full transition-colors ${
                  isActive ? "bg-accent text-accent-foreground" : "bg-secondary text-muted-foreground group-hover:bg-accent/20"
                }`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-semibold text-card-foreground md:text-base">{cat.name}</span>
                <span className="text-xs text-muted-foreground">{isActive ? "সব দেখুন" : "ব্রাউজ করুন"}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
