import { useState } from "react";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import CategorySection from "@/components/CategorySection";
import FeaturedProducts from "@/components/FeaturedProducts";
import FlashSaleSection from "@/components/FlashSaleSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { products, type Category } from "@/data/products";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroBanner />
        <CategorySection onSelect={setSelectedCategory} selected={selectedCategory} />
        <FeaturedProducts
          products={products}
          selectedCategory={selectedCategory}
          onDetails={() => {}}
        />
        <FlashSaleSection />
        <WhyChooseUs />
        <Testimonials />
        <NewsletterSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Index;
