import { motion } from "framer-motion";

const brands = [
  "Apple", "Samsung", "Sony", "Anker", "JBL", "Xiaomi", "Baseus", "QCY",
  "Amazfit", "Google", "Haylou", "Realme", "OnePlus", "Bose",
];

const BrandMarquee = () => {
  return (
    <section className="relative overflow-hidden border-y border-border/20 bg-secondary/30 py-8">
      <div className="container mb-4">
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/40">
          বিশ্বসেরা ব্র্যান্ড
        </p>
      </div>
      {/* Marquee */}
      <div className="relative flex overflow-hidden">
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-background to-transparent" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex shrink-0 items-center gap-12"
        >
          {[...brands, ...brands].map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="shrink-0 font-display text-lg font-bold text-muted-foreground/20 transition-colors duration-300 hover:text-accent/50 md:text-xl"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BrandMarquee;
