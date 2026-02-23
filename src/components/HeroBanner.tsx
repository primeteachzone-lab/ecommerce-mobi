import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-banner.jpg";

const HeroBanner = () => {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="প্রিমিয়াম স্মার্টওয়াচ"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-transparent" />
      <div className="container relative z-10 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl font-bold leading-tight text-primary-foreground md:text-6xl lg:text-7xl">
            টেকনোলজির <br />
            <span className="text-accent">নতুন সংজ্ঞা</span>
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/80 md:text-xl">
            আধুনিক গ্যাজেট যা আপনার লাইফস্টাইলকে বদলে দেবে।
          </p>
          <Button
            size="lg"
            className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
          >
            এক্সপ্লোর করুন <ArrowDown className="ml-1 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroBanner;
