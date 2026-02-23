import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { products, formatPrice, getStockLabel, getWhatsAppLink, PHONE_NUMBER } from "@/data/products";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  MessageCircle, Phone, Star, ChevronLeft, ShieldCheck, Truck, Headset,
  ArrowRight, Check, Minus, Plus, ShoppingCart, Banknote,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container flex min-h-[50vh] flex-col items-center justify-center gap-4">
          <p className="text-xl text-muted-foreground">প্রোডাক্ট খুঁজে পাওয়া যায়নি</p>
          <Button onClick={() => navigate("/")} variant="outline">হোমে ফিরে যান</Button>
        </div>
        <Footer />
      </div>
    );
  }

  const stock = getStockLabel(product.stock);
  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Breadcrumb */}
        <div className="border-b bg-secondary/30">
          <div className="container py-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Link to="/" className="transition-colors hover:text-accent">হোম</Link>
              <span>/</span>
              <span className="transition-colors hover:text-accent">{product.categoryLabel}</span>
              <span>/</span>
              <span className="text-foreground">{product.name}</span>
            </div>
          </div>
        </div>

        {/* Part 1: Gallery + Info */}
        <section className="py-8 md:py-12">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
              {/* Left Column: Image Gallery (60%) */}
              <div className="lg:col-span-3">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Main Image */}
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-secondary to-secondary/50">
                    <img
                      src={product.images[selectedImage]}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    {product.originalPrice && (
                      <span className="absolute left-4 top-4 rounded-full bg-destructive px-4 py-1.5 text-sm font-bold text-destructive-foreground shadow-lg">
                        {Math.round((1 - product.price / product.originalPrice) * 100)}% ছাড়
                      </span>
                    )}
                  </div>

                  {/* Thumbnail Strip */}
                  <div className="mt-4 flex gap-3">
                    {product.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedImage(i)}
                        className={`relative aspect-square w-16 overflow-hidden rounded-xl border-2 transition-all md:w-20 ${
                          selectedImage === i
                            ? "border-accent shadow-gold"
                            : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img src={img} alt={`${product.name} - ${i + 1}`} className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Product Info (40%) - Sticky */}
              <div className="lg:col-span-2">
                <div className="lg:sticky lg:top-24">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="space-y-6"
                  >
                    {/* Category */}
                    <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                      {product.categoryLabel}
                    </span>

                    {/* Title */}
                    <h1 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-4xl">
                      {product.name}
                    </h1>

                    {/* Rating */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-display text-sm font-semibold text-foreground">{product.rating}</span>
                      <span className="text-xs text-muted-foreground">({product.reviewCount.toLocaleString()}+ রিভিউ)</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-4xl font-extrabold text-foreground">{formatPrice(product.price)}</span>
                      {product.originalPrice && (
                        <span className="text-lg text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
                      )}
                    </div>

                    {/* Short Description */}
                    <p className="font-bengali text-base leading-relaxed text-muted-foreground">
                      {product.shortDescription}
                    </p>

                    {/* Stock */}
                    <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                      product.stock === 0
                        ? "bg-destructive/10 text-destructive"
                        : product.stock <= 5
                          ? "bg-amber-500/10 text-amber-600"
                          : "bg-success/10 text-success"
                    }`}>
                      <span className={`h-2 w-2 rounded-full ${
                        product.stock === 0 ? "bg-destructive" : product.stock <= 5 ? "bg-amber-500" : "bg-success"
                      }`} />
                      {stock.text}
                    </div>

                    {/* Quantity Selector */}
                    <div className="space-y-2">
                      <label className="font-bengali text-sm font-semibold text-foreground">পরিমাণ</label>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center overflow-hidden rounded-xl border-2 border-border">
                          <button
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="flex h-11 w-11 items-center justify-center transition-colors hover:bg-secondary"
                            disabled={quantity <= 1}
                          >
                            <Minus className="h-4 w-4 text-muted-foreground" />
                          </button>
                          <span className="flex h-11 w-14 items-center justify-center border-x-2 border-border font-display text-base font-bold text-foreground">
                            {quantity}
                          </span>
                          <button
                            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                            className="flex h-11 w-11 items-center justify-center transition-colors hover:bg-secondary"
                            disabled={quantity >= product.stock}
                          >
                            <Plus className="h-4 w-4 text-muted-foreground" />
                          </button>
                        </div>
                        <span className="font-bengali text-xs text-muted-foreground">
                          সর্বোচ্চ {product.stock}টি
                        </span>
                      </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="space-y-3 pt-2">
                      <Button
                        size="lg"
                        className="w-full rounded-xl bg-accent py-6 text-base font-bold text-accent-foreground shadow-lg transition-all hover:bg-accent/90 hover:shadow-xl"
                        disabled={product.stock === 0}
                        onClick={() => {
                          addToCart(product, quantity);
                          toast.success(`${product.name} কার্টে যোগ হয়েছে!`);
                        }}
                      >
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        কার্টে যোগ করুন
                      </Button>
                      <Button
                        asChild
                        size="lg"
                        className="w-full rounded-xl bg-success py-6 text-base font-bold text-success-foreground shadow-lg transition-all hover:bg-success/90 hover:shadow-xl"
                        disabled={product.stock === 0}
                      >
                        <a href={getWhatsAppLink(`ক্যাশ অন ডেলিভারি অর্ডার: ${product.name} (${quantity}টি) - মূল্য: ${formatPrice(product.price * quantity)}`)} target="_blank" rel="noopener noreferrer">
                          <Banknote className="mr-2 h-5 w-5" />
                          ক্যাশ অন ডেলিভারিতে অর্ডার করুন
                        </a>
                      </Button>
                      <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="w-full rounded-xl border-2 border-primary py-6 text-base font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
                      >
                        <a href={`tel:${PHONE_NUMBER}`}>
                          <Phone className="mr-2 h-5 w-5" />
                          কল করুন
                        </a>
                      </Button>
                    </div>

                    {/* Trust Badges */}
                    <div className="grid grid-cols-3 gap-3 pt-4">
                      {[
                        { icon: ShieldCheck, label: "অরিজিনাল" },
                        { icon: Truck, label: "দ্রুত ডেলিভারি" },
                        { icon: Headset, label: "২৪/৭ সাপোর্ট" },
                      ].map(({ icon: Icon, label }) => (
                        <div key={label} className="flex flex-col items-center gap-1.5 rounded-xl bg-secondary/50 p-3 text-center">
                          <Icon className="h-5 w-5 text-accent" />
                          <span className="text-[10px] font-semibold text-muted-foreground">{label}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Part 2: Tabs - Description / Specs / Reviews */}
        <section className="border-t bg-secondary/20 py-12 md:py-16">
          <div className="container max-w-4xl">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="mb-8 grid w-full grid-cols-3 rounded-xl bg-secondary p-1">
                <TabsTrigger value="description" className="rounded-lg font-bengali text-sm font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm">
                  বিবরণ
                </TabsTrigger>
                <TabsTrigger value="specs" className="rounded-lg font-bengali text-sm font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm">
                  স্পেসিফিকেশন
                </TabsTrigger>
                <TabsTrigger value="reviews" className="rounded-lg font-bengali text-sm font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm">
                  রিভিউ
                </TabsTrigger>
              </TabsList>

              {/* Description Tab */}
              <TabsContent value="description" className="space-y-8">
                <div className="prose-editorial">
                  <p className="font-bengali text-lg leading-[1.9] text-foreground/80">
                    {product.fullDescription}
                  </p>
                </div>

                {product.features.length > 0 && (
                  <div className="space-y-4 pt-4">
                    <h3 className="font-display text-xl font-bold text-foreground">মূল বৈশিষ্ট্যসমূহ</h3>
                    <div className="space-y-4">
                      {product.features.map((feature, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -16 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="flex gap-4 rounded-xl border bg-card p-5"
                        >
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10">
                            <Check className="h-4 w-4 text-accent" />
                          </div>
                          <p className="font-bengali text-sm leading-relaxed text-muted-foreground">{feature}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* Specs Tab */}
              <TabsContent value="specs">
                <div className="overflow-hidden rounded-2xl border bg-card">
                  <div className="border-b bg-secondary/30 px-6 py-4">
                    <h3 className="font-display text-base font-bold text-foreground">টেকনিক্যাল স্পেসিফিকেশন</h3>
                  </div>
                  <div className="divide-y divide-border/50">
                    {product.specs.map((spec, i) => (
                      <div key={spec.label} className={`flex justify-between px-6 py-4 text-sm ${i % 2 === 0 ? "" : "bg-secondary/20"}`}>
                        <span className="font-bengali font-medium text-muted-foreground">{spec.label}</span>
                        <span className="font-display font-semibold text-foreground">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Reviews Tab */}
              <TabsContent value="reviews">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 rounded-2xl border bg-card p-6">
                    <div className="text-center">
                      <p className="font-display text-5xl font-extrabold text-foreground">{product.rating}</p>
                      <div className="mt-1 flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"}`} />
                        ))}
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{product.reviewCount.toLocaleString()}+ রিভিউ</p>
                    </div>
                    <div className="flex-1 space-y-2">
                      {[5, 4, 3, 2, 1].map((star) => {
                        const pct = star === 5 ? 72 : star === 4 ? 20 : star === 3 ? 5 : star === 2 ? 2 : 1;
                        return (
                          <div key={star} className="flex items-center gap-2">
                            <span className="w-3 text-xs text-muted-foreground">{star}</span>
                            <Star className="h-3 w-3 fill-accent text-accent" />
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                              <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
                            </div>
                            <span className="w-8 text-right text-xs text-muted-foreground">{pct}%</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <p className="text-center font-bengali text-sm text-muted-foreground">
                    রিভিউ শীঘ্রই আসছে। আপনি কি এই প্রোডাক্ট সম্পর্কে জানতে চান?
                  </p>
                  <div className="flex justify-center">
                    <Button asChild className="rounded-full bg-success text-success-foreground hover:bg-success/90">
                      <a href={getWhatsAppLink(product.name)} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp এ জিজ্ঞেস করুন
                      </a>
                    </Button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Part 3: Related Products */}
        {relatedProducts.length > 0 && (
          <section className="py-12 md:py-16">
            <div className="container">
              <div className="mb-8 flex items-center justify-between">
                <h2 className="font-display text-2xl font-extrabold text-foreground md:text-3xl">সম্পর্কিত প্রোডাক্ট</h2>
                <Link to="/" className="flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent/80">
                  সবগুলো দেখুন <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Horizontal Scroll */}
              <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollSnapType: "x mandatory" }}>
                {relatedProducts.map((rp) => (
                  <Link
                    key={rp.id}
                    to={`/product/${rp.id}`}
                    className="group flex w-56 shrink-0 flex-col overflow-hidden rounded-2xl border bg-card shadow-premium transition-all hover:shadow-premium-lg md:w-64"
                    style={{ scrollSnapAlign: "start" }}
                  >
                    <div className="relative aspect-square overflow-hidden bg-secondary">
                      <img src={rp.images[0]} alt={rp.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-display text-sm font-bold text-card-foreground line-clamp-1">{rp.name}</h3>
                      <p className="mt-1 font-display text-lg font-extrabold text-foreground">{formatPrice(rp.price)}</p>
                      <Button size="sm" className="mt-3 w-full rounded-lg bg-primary text-xs font-semibold text-primary-foreground hover:bg-primary/90">
                        ডিটেলস
                      </Button>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Sticky Bottom CTA (Mobile) */}
        <div className="fixed bottom-0 left-0 right-0 z-40 border-t bg-background/95 p-3 backdrop-blur-xl lg:hidden">
          <div className="flex gap-2">
            <Button
              size="lg"
              className="flex-1 rounded-xl bg-accent text-sm font-bold text-accent-foreground"
              disabled={product.stock === 0}
              onClick={() => {
                addToCart(product, quantity);
                toast.success(`${product.name} কার্টে যোগ হয়েছে!`);
              }}
            >
              <ShoppingCart className="mr-1.5 h-4 w-4" /> কার্টে যোগ করুন
            </Button>
            <Button
              asChild
              size="lg"
              className="flex-1 rounded-xl bg-success text-sm font-bold text-success-foreground"
              disabled={product.stock === 0}
            >
              <a href={getWhatsAppLink(`ক্যাশ অন ডেলিভারি: ${product.name} (${quantity}টি)`)} target="_blank" rel="noopener noreferrer">
                <Banknote className="mr-1.5 h-4 w-4" /> ক্যাশ অন ডেলিভারি
              </a>
            </Button>
          </div>
        </div>
      </main>

      <div className="pb-20 lg:pb-0">
        <Footer />
      </div>
      <div className="hidden lg:block">
        <FloatingWhatsApp />
      </div>
    </div>
  );
};

export default ProductDetail;
