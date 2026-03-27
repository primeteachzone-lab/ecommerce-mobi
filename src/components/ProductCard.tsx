import { Button } from "@/components/ui/button";
import { type Product, formatPrice, getStockLabel } from "@/data/products";
import { motion } from "framer-motion";
import { Eye, GitCompareArrows, Check, Star, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCompare } from "@/context/CompareContext";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

interface Props {
  product: Product;
  onDetails?: (product: Product) => void;
  index: number;
}

const ProductCard = ({ product, onDetails, index }: Props) => {
  const stock = getStockLabel(product.stock);
  const navigate = useNavigate();
  const { addToCompare, isInCompare, removeFromCompare } = useCompare();
  const { addToCart } = useCart();
  const inCompare = isInCompare(product.id);

  const handleClick = () => navigate(`/product/${product.id}`);

  const handleCompareToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inCompare) {
      removeFromCompare(product.id);
      toast.info(`${product.name} তুলনা থেকে সরানো হয়েছে`);
    } else {
      addToCompare(product);
      toast.success(`${product.name} তুলনায় যোগ হয়েছে`);
    }
  };

  const handleOrder = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} কার্টে যোগ হয়েছে`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-border/40 bg-card transition-all duration-500 hover:border-accent/20 hover:shadow-[0_16px_64px_-12px_hsl(var(--primary)/0.12)]"
      onClick={handleClick}
    >
      {/* Image */}
      <div className="relative aspect-[4/3.5] overflow-hidden bg-secondary">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Quick view overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="rounded-full bg-background/95 px-5 py-2.5 text-xs font-semibold text-foreground opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 scale-90 group-hover:scale-100 shadow-premium">
            <Eye className="mr-1.5 inline-block h-3.5 w-3.5" /> ডিটেলস দেখুন
          </span>
        </div>

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.originalPrice && (
            <span className="rounded-lg bg-destructive px-2.5 py-1 text-[10px] font-bold text-destructive-foreground shadow-md">
              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
            </span>
          )}
          <span className={`rounded-lg px-2.5 py-1 text-[10px] font-bold backdrop-blur-md shadow-sm ${
            product.stock === 0
              ? "bg-destructive/90 text-destructive-foreground"
              : product.stock <= 5
              ? "bg-amber-500/90 text-white"
              : "bg-success/90 text-success-foreground"
          }`}>
            {stock.text}
          </span>
        </div>

        {/* Compare button */}
        <button
          onClick={handleCompareToggle}
          className={`absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 ${
            inCompare
              ? "bg-accent text-accent-foreground shadow-gold"
              : "bg-background/70 text-muted-foreground opacity-0 group-hover:opacity-100 hover:bg-accent hover:text-accent-foreground"
          }`}
        >
          {inCompare ? <Check className="h-3.5 w-3.5" /> : <GitCompareArrows className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Rating */}
        <div className="mb-2.5 flex items-center gap-1.5">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`h-3 w-3 ${i < Math.round(product.rating) ? "fill-accent text-accent" : "text-border"}`} />
            ))}
          </div>
          <span className="text-[10px] text-muted-foreground/50">({product.reviewCount})</span>
        </div>

        <h3 className="font-display text-sm font-bold text-card-foreground leading-snug md:text-base line-clamp-2">{product.name}</h3>
        <p className="mt-1.5 text-xs text-muted-foreground/60 line-clamp-1">{product.shortDescription}</p>

        {/* Price + Actions */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="font-display text-xl font-extrabold text-foreground">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-[11px] text-muted-foreground/40 line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <Button
            onClick={handleOrder}
            size="sm"
            className="rounded-xl bg-accent px-4 text-accent-foreground shadow-gold hover:bg-accent/90 hover:shadow-gold-lg transition-all duration-300 hover:scale-105"
            disabled={product.stock === 0}
          >
            <ShoppingBag className="mr-1 h-3.5 w-3.5" />
            <span className="text-xs font-bold">অর্ডার</span>
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
