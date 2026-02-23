import { type Product, type Category } from "@/data/products";
import ProductCard from "./ProductCard";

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
    <section id="products" className="bg-secondary/30 py-16 md:py-24">
      <div className="container">
        <h2 className="mb-2 text-center text-sm font-semibold uppercase tracking-widest text-accent">
          {selectedCategory ? "ফিল্টার করা প্রোডাক্ট" : "ফিচার্ড প্রোডাক্ট"}
        </h2>
        <p className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
          {selectedCategory ? "আপনার পছন্দের ক্যাটাগরি" : "আমাদের সেরা কালেকশন"}
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} onDetails={onDetails} index={i} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground">এই ক্যাটাগরিতে কোনো প্রোডাক্ট নেই।</p>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
