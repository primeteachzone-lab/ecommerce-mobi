import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MessageCircle, Phone } from "lucide-react";
import { type Product, formatPrice, getStockLabel, getWhatsAppLink, PHONE_NUMBER } from "@/data/products";

interface Props {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}

const ProductDetailModal = ({ product, open, onClose }: Props) => {
  if (!product) return null;
  const stock = getStockLabel(product.stock);

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">{product.name}</DialogTitle>
          <DialogDescription>{product.shortDescription}</DialogDescription>
        </DialogHeader>

        {/* Image */}
        <div className="aspect-video overflow-hidden rounded-lg bg-secondary">
          <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
        </div>

        {/* Price & Stock */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-foreground">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <span className={`text-sm font-semibold ${stock.color}`}>{stock.text}</span>
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed text-muted-foreground">{product.fullDescription}</p>

        {/* Specs */}
        <div className="rounded-lg border bg-secondary/50 p-4">
          <h4 className="mb-3 text-sm font-semibold text-foreground">স্পেসিফিকেশন</h4>
          <div className="space-y-2">
            {product.specs.map((s) => (
              <div key={s.label} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{s.label}</span>
                <span className="font-medium text-foreground">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            asChild
            className="flex-1 bg-success text-success-foreground hover:bg-success/90"
            size="lg"
            disabled={product.stock === 0}
          >
            <a href={getWhatsAppLink(product.name)} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp এ অর্ডার করুন
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            size="lg"
          >
            <a href={`tel:${PHONE_NUMBER}`}>
              <Phone className="mr-2 h-5 w-5" /> কল করুন
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductDetailModal;
