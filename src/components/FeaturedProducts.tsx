import { type Product, type Category } from "@/data/products";
import ProductCard from "./ProductCard";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, TrendingUp, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface Props {
  products: Product[];
  selectedCategory: Category | null;
  onDetails: (product: Product) => void;
}

const FeaturedProducts = ({ products, selectedCategory, onDetails }: Props) => {
  const navigate = useNavigate();
  const filtered = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products.filter((p) => p.featured);

  return (
    <section id="products" className="relative overflow-hidden py-20 md:py-28">
      {/* Subtle background */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: "radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }} />
      <div className="absolute -right-32 top-1/4 h-[500px] w-[500px] rounded-full bg-accent/[0.03] blur-[150px]" />
      <div className="absolute -left-32 bottom-1/4 h-96 w-96 rounded-full bg-primary/[0.02] blur-[120px]" />

      <div className="container relative">
        {/* Section header - centered */}
        <div className="mb-14 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-4 flex items-center justify-center gap-2"
          >
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent" />
            <Crown className="h-4 w-4 text-accent" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
              {selectedCategory ? "ফিল্টার করা প্রোডাক্ট" : "ফিচার্ড কালেকশন"}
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
            {selectedCategory ? "আপনার পছন্দের ক্যাটাগরি" : "আমাদের সেরা কালেকশন"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground/70"
          >
            প্রতিটি প্রোডাক্ট যত্নসহকারে বাছাই করা হয়েছে
          </motion.p>

          {/* Trending badge + View all */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 flex items-center justify-center gap-3"
          >
            <div className="flex items-center gap-2 rounded-full border border-success/20 bg-success/5 px-4 py-2">
              <TrendingUp className="h-3.5 w-3.5 text-success" />
              <span className="text-[11px] font-semibold text-success">ট্রেন্ডিং</span>
            </div>
            <Button
              variant="outline"
              className="group rounded-full border-border/50 px-6 py-5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-accent/40 hover:text-accent hover:shadow-gold"
              onClick={() => navigate("/products")}
            >
              সব দেখুন
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>

        {/* Products grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} onDetails={onDetails} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center py-24">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-secondary">
              <Sparkles className="h-8 w-8 text-muted-foreground/40" />
            </div>
            <p className="mt-5 text-base text-muted-foreground">এই ক্যাটাগরিতে কোনো প্রোডাক্ট নেই।</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
