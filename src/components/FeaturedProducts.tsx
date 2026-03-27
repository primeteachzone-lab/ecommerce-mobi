import { type Product, type Category } from "@/data/products";
import ProductCard from "./ProductCard";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";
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
    <section id="products" className="relative overflow-hidden py-16 md:py-24">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: "radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }} />
      {/* Decorative gradient blob */}
      <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-accent/[0.03] blur-[120px]" />

      <div className="container relative">
        {/* Section header */}
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-3 flex items-center gap-2"
            >
              <div className="h-px w-8 bg-accent" />
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
                {selectedCategory ? "ফিল্টার করা প্রোডাক্ট" : "ফিচার্ড কালেকশন"}
              </span>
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
              className="mt-3 max-w-md text-sm text-muted-foreground"
            >
              প্রতিটি প্রোডাক্ট যত্নসহকারে বাছাই করা হয়েছে
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <div className="hidden items-center gap-2 rounded-full border border-success/20 bg-success/5 px-3 py-1.5 md:flex">
              <TrendingUp className="h-3 w-3 text-success" />
              <span className="text-[10px] font-semibold text-success">ট্রেন্ডিং</span>
            </div>
            <Button
              variant="outline"
              className="group rounded-full border-border/50 px-6 py-5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-accent/40 hover:text-accent hover:shadow-gold"
              onClick={() => navigate("/products")}
            >
              সব প্রোডাক্ট দেখুন
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>

        {/* Products grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} onDetails={onDetails} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center py-24">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary">
              <Sparkles className="h-7 w-7 text-muted-foreground/40" />
            </div>
            <p className="mt-4 text-base text-muted-foreground">এই ক্যাটাগরিতে কোনো প্রোডাক্ট নেই।</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
