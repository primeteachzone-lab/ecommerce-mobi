import { useState } from "react";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import CategorySection from "@/components/CategorySection";
import FeaturedProducts from "@/components/FeaturedProducts";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ProductDetailModal from "@/components/ProductDetailModal";
import { products, type Product, type Category } from "@/data/products";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroBanner />
        <CategorySection onSelect={setSelectedCategory} selected={selectedCategory} />
        <FeaturedProducts
          products={products}
          selectedCategory={selectedCategory}
          onDetails={setDetailProduct}
        />
        <WhyChooseUs />
        <Testimonials />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <ProductDetailModal
        product={detailProduct}
        open={!!detailProduct}
        onClose={() => setDetailProduct(null)}
      />
    </div>
  );
};

export default Index;
