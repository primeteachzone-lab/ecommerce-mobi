import { motion } from "framer-motion";
import { Headphones, Watch, Battery, Speaker, Smartphone, Laptop, Cable, Gamepad2 } from "lucide-react";

const brands = [
  { name: "Apple", icon: Smartphone },
  { name: "Samsung", icon: Watch },
  { name: "Sony", icon: Headphones },
  { name: "Anker", icon: Battery },
  { name: "JBL", icon: Speaker },
  { name: "Xiaomi", icon: Smartphone },
  { name: "Baseus", icon: Cable },
  { name: "QCY", icon: Headphones },
  { name: "Amazfit", icon: Watch },
  { name: "Google", icon: Laptop },
  { name: "Haylou", icon: Headphones },
  { name: "Realme", icon: Smartphone },
  { name: "OnePlus", icon: Gamepad2 },
  { name: "Bose", icon: Speaker },
];

const BrandMarquee = () => {
  return (
    <section className="relative overflow-hidden bg-secondary/30 py-10 md:py-12">
      {/* Subtle top/bottom lines */}
      <div className="absolute left-0 top-0 right-0 h-px bg-gradient-to-r from-transparent via-border/40 to-transparent" />
      <div className="absolute left-0 bottom-0 right-0 h-px bg-gradient-to-r from-transparent via-border/40 to-transparent" />

      <div className="container mb-5">
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.35em] text-muted-foreground/35">
          বিশ্বসেরা ব্র্যান্ড আমাদের সাথে
        </p>
      </div>

      {/* Marquee */}
      <div className="relative flex overflow-hidden">
        {/* Fade edges — wider for premium feel */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 md:w-48 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 md:w-48 bg-gradient-to-l from-background to-transparent" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="flex shrink-0 items-center gap-6 md:gap-8"
        >
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="group flex shrink-0 items-center gap-3 rounded-2xl border border-border/30 bg-card/60 px-6 py-3.5 backdrop-blur-sm transition-all duration-500 hover:border-accent/25 hover:bg-card hover:shadow-premium hover:scale-105"
            >
              <brand.icon className="h-4 w-4 text-muted-foreground/30 transition-colors duration-300 group-hover:text-accent" />
              <span className="font-display text-sm font-bold text-muted-foreground/40 transition-colors duration-300 group-hover:text-foreground/70 md:text-base">
                {brand.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BrandMarquee;
