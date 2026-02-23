import { type Product, type Category } from "@/data/products";
import ProductCard from "./ProductCard";
import { motion } from "framer-motion";

interface Props {
  products: Product[];
  selectedCategory: Category | null;
  onDetails: (product: Product) => void;
}

const FeaturedProducts = ({ products, selectedCategory, onDetails }: Props) => {
  const filtered = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products.filter((p) => p.featured);

  return (
    <section id="products" className="relative overflow-hidden py-20 md:py-28">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,hsl(var(--accent)/0.03)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,hsl(var(--primary)/0.02)_0%,transparent_50%)]" />

      <div className="container relative">
        <div className="mx-auto mb-16 max-w-xl text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
          >
            {selectedCategory ? "ফিল্টার করা প্রোডাক্ট" : "ফিচার্ড"}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-5 font-display text-3xl font-extrabold text-foreground md:text-5xl"
          >
            {selectedCategory ? "আপনার পছন্দের ক্যাটাগরি" : "আমাদের সেরা কালেকশন"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-4 text-base text-muted-foreground"
          >
            প্রতিটি প্রোডাক্ট যত্নসহকারে বাছাই করা হয়েছে
          </motion.p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} onDetails={onDetails} index={i} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="py-20 text-center text-lg text-muted-foreground">এই ক্যাটাগরিতে কোনো প্রোডাক্ট নেই।</p>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
