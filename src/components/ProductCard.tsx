import { Button } from "@/components/ui/button";
import { type Product, formatPrice, getStockLabel } from "@/data/products";
import { motion } from "framer-motion";

interface Props {
  product: Product;
  onDetails: (product: Product) => void;
  index: number;
}

const ProductCard = ({ product, onDetails, index }: Props) => {
  const stock = getStockLabel(product.stock);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.originalPrice && (
          <span className="absolute left-3 top-3 rounded-full bg-destructive px-2.5 py-1 text-xs font-semibold text-destructive-foreground">
            সেল
          </span>
        )}
      </div>
      <div className="p-4 md:p-5">
        <p className={`text-xs font-medium ${stock.color}`}>{stock.text}</p>
        <h3 className="mt-1 text-lg font-semibold text-card-foreground">{product.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{product.shortDescription}</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xl font-bold text-foreground">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
        <Button
          onClick={() => onDetails(product)}
          className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90"
          disabled={product.stock === 0}
        >
          ডিটেলস দেখুন
        </Button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
