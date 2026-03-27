import { useState } from "react";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import BrandStatsBar from "@/components/BrandStatsBar";
import CategorySection from "@/components/CategorySection";
import FeaturedProducts from "@/components/FeaturedProducts";
import FlashSaleSection from "@/components/FlashSaleSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { products, type Category } from "@/data/products";
import { useStoreSettings } from "@/hooks/useStoreSettings";

const SectionDivider = ({ accent = false }: { accent?: boolean }) => (
  <div className="flex items-center justify-center py-2">
    <div className={`h-px w-16 ${accent ? "bg-accent/20" : "bg-border/30"}`} />
    <div className={`mx-3 h-1.5 w-1.5 rounded-full ${accent ? "bg-accent/30" : "bg-border/50"}`} />
    <div className={`h-px w-16 ${accent ? "bg-accent/20" : "bg-border/30"}`} />
  </div>
);

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const { data: settings } = useStoreSettings();
  const sections = settings?.homepageSections;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroBanner />
        <BrandStatsBar />
        {(!sections || sections.show_categories) && (
          <CategorySection onSelect={setSelectedCategory} selected={selectedCategory} />
        )}
        {(!sections || sections.show_featured) && (
          <>
            <SectionDivider />
            <FeaturedProducts
              products={products}
              selectedCategory={selectedCategory}
              onDetails={() => {}}
            />
          </>
        )}
        {(!sections || sections.show_flash_sale) && <FlashSaleSection />}
        {(!sections || sections.show_why_choose) && <WhyChooseUs />}
        {(!sections || sections.show_testimonials) && (
          <>
            <SectionDivider accent />
            <Testimonials />
          </>
        )}
        {(!sections || sections.show_newsletter) && <NewsletterSection />}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Index;
