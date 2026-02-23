import { Button } from "@/components/ui/button";
import { ArrowDown, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-banner.jpg";

const HeroBanner = () => {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden">
      {/* Background Image */}
      <img
        src={heroBg}
        alt="প্রিমিয়াম স্মার্টওয়াচ"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      {/* Multi-layer gradient overlay — cinematic dark */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-primary/20" />

      {/* Decorative elements */}
      <div className="absolute right-10 top-1/4 h-96 w-96 rounded-full bg-accent/8 blur-[120px]" />
      <div className="absolute bottom-1/3 left-1/3 h-64 w-64 rounded-full bg-accent/5 blur-[100px]" />
      <div className="absolute right-1/4 bottom-0 h-48 w-48 rounded-full bg-primary-foreground/3 blur-[80px]" />

      <div className="container relative z-10 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-5 py-2 text-sm font-semibold text-accent backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5" />
            প্রিমিয়াম কালেকশন ২০২৬
          </motion.div>

          <h1 className="font-display text-5xl font-extrabold leading-[1.05] text-primary-foreground md:text-7xl lg:text-8xl">
            টেকনোলজির
            <br />
            <span className="bg-gradient-to-r from-accent via-amber-300 to-accent bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-x">
              নতুন সংজ্ঞা
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-lg font-light leading-relaxed text-primary-foreground/65 md:text-xl">
            আধুনিক গ্যাজেট যা আপনার লাইফস্টাইলকে সম্পূর্ণ বদলে দেবে।
            <br className="hidden md:block" />
            প্রিমিয়াম কোয়ালিটি, বিশ্বস্ত সার্ভিস।
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              className="rounded-full bg-accent px-8 text-base font-bold text-accent-foreground shadow-gold transition-all duration-300 hover:bg-accent/90 hover:shadow-gold-lg hover:scale-[1.02]"
              onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
            >
              এক্সপ্লোর করুন
              <ArrowDown className="ml-2 h-4 w-4 animate-float" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-primary-foreground/15 bg-primary-foreground/5 px-8 text-base font-medium text-primary-foreground backdrop-blur-md transition-all duration-300 hover:bg-primary-foreground/10 hover:border-primary-foreground/25"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              যোগাযোগ করুন
            </Button>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-16 flex gap-10 border-t border-primary-foreground/10 pt-8 md:gap-14"
          >
            {[
              { value: "৫০০+", label: "সন্তুষ্ট গ্রাহক" },
              { value: "১০০%", label: "অরিজিনাল" },
              { value: "২৪/৭", label: "সাপোর্ট" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-extrabold text-accent md:text-4xl">{stat.value}</p>
                <p className="mt-1 text-xs font-medium tracking-wide text-primary-foreground/45">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border-2 border-primary-foreground/15 p-1">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroBanner;
