import { Button } from "@/components/ui/button";
import { type Product, formatPrice, getStockLabel } from "@/data/products";
import { motion } from "framer-motion";
import { Eye, GitCompareArrows, Check, Star, ShoppingBag, Heart, Flame } from "lucide-react";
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

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10 }}
      className="group cursor-pointer overflow-hidden rounded-3xl border border-border/20 bg-card transition-all duration-500 hover:border-accent/20 hover:shadow-[0_30px_80px_-20px_hsl(var(--primary)/0.15)]"
      onClick={handleClick}
    >
      {/* Image */}
      <div className="relative aspect-[4/3.5] overflow-hidden bg-secondary">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:brightness-[1.05]"
          loading="lazy"
        />

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Quick view overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            initial={false}
            className="flex items-center gap-2 rounded-full bg-background/95 px-7 py-3 text-xs font-semibold text-foreground opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 scale-90 group-hover:scale-100 shadow-lg"
          >
            <Eye className="h-4 w-4" /> ডিটেলস দেখুন
          </motion.span>
        </div>

        {/* Badges — left top */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {discount > 0 && (
            <span className="flex items-center gap-1 rounded-xl bg-destructive px-3 py-1.5 text-[10px] font-bold text-destructive-foreground shadow-lg">
              <Flame className="h-3 w-3" />
              -{discount}%
            </span>
          )}
          <span className={`rounded-xl px-3 py-1.5 text-[10px] font-bold backdrop-blur-md shadow-sm ${
            product.stock === 0
              ? "bg-destructive/90 text-destructive-foreground"
              : product.stock <= 5
              ? "bg-amber-500/90 text-white"
              : "bg-success/90 text-success-foreground"
          }`}>
            {stock.text}
          </span>
        </div>

        {/* Action buttons - top right */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            onClick={handleCompareToggle}
            className={`flex h-10 w-10 items-center justify-center rounded-xl backdrop-blur-md transition-all duration-300 ${
              inCompare
                ? "bg-accent text-accent-foreground shadow-[0_0_20px_hsl(var(--accent)/0.3)]"
                : "bg-background/70 text-muted-foreground opacity-0 group-hover:opacity-100 hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            {inCompare ? <Check className="h-4 w-4" /> : <GitCompareArrows className="h-4 w-4" />}
          </button>
          <button
            onClick={(e) => e.stopPropagation()}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/70 text-muted-foreground opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 hover:bg-pink-500 hover:text-white"
          >
            <Heart className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        {/* Category + Rating row */}
        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-md bg-accent/8 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent/80">{product.categoryLabel}</span>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, si) => (
                <Star key={si} className={`h-3 w-3 ${si < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"}`} />
              ))}
            </div>
            <span className="text-[10px] text-muted-foreground/40">({product.reviewCount})</span>
          </div>
        </div>

        <h3 className="font-display text-base font-bold text-card-foreground leading-snug line-clamp-2">{product.name}</h3>
        <p className="mt-2 text-xs text-muted-foreground/45 line-clamp-1">{product.shortDescription}</p>

        {/* Divider */}
        <div className="my-4 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />

        {/* Price + Actions */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="font-display text-xl font-extrabold text-foreground">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="ml-2 text-xs text-muted-foreground/35 line-through">{formatPrice(product.originalPrice)}</span>
            )}
            {discount > 0 && (
              <span className="ml-2 text-[10px] font-bold text-success">৳{(product.originalPrice! - product.price).toLocaleString()} সেভ</span>
            )}
          </div>
          <Button
            onClick={handleOrder}
            size="sm"
            className="rounded-xl bg-accent px-5 py-2.5 text-accent-foreground shadow-[0_4px_20px_hsl(var(--accent)/0.3)] hover:bg-accent/90 hover:shadow-[0_8px_30px_hsl(var(--accent)/0.4)] transition-all duration-300 hover:scale-105"
            disabled={product.stock === 0}
          >
            <ShoppingBag className="mr-1.5 h-4 w-4" />
            <span className="text-xs font-bold">অর্ডার</span>
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
