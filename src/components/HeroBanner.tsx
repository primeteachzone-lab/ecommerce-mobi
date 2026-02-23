import { Button } from "@/components/ui/button";
import { ArrowDown, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-banner.jpg";

const HeroBanner = () => {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden">
      {/* Background Image */}
      <img
        src={heroBg}
        alt="প্রিমিয়াম স্মার্টওয়াচ"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      {/* Multi-layer gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />

      {/* Decorative elements */}
      <div className="absolute right-0 top-1/4 h-72 w-72 rounded-full bg-accent/10 blur-[100px]" />
      <div className="absolute bottom-1/4 left-1/4 h-48 w-48 rounded-full bg-accent/5 blur-[80px]" />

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
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            প্রিমিয়াম কালেকশন ২০২৬
          </motion.div>

          <h1 className="font-display text-5xl font-extrabold leading-[1.1] text-primary-foreground md:text-7xl lg:text-8xl">
            টেকনোলজির
            <br />
            <span className="bg-gradient-to-r from-accent via-amber-300 to-accent bg-clip-text text-transparent">
              নতুন সংজ্ঞা
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg font-light leading-relaxed text-primary-foreground/70 md:text-xl">
            আধুনিক গ্যাজেট যা আপনার লাইফস্টাইলকে সম্পূর্ণ বদলে দেবে।
            <br className="hidden md:block" />
            প্রিমিয়াম কোয়ালিটি, বিশ্বস্ত সার্ভিস।
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              className="rounded-full bg-accent px-8 text-base font-semibold text-accent-foreground shadow-gold transition-all hover:bg-accent/90 hover:shadow-gold-lg"
              onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
            >
              এক্সপ্লোর করুন
              <ArrowDown className="ml-2 h-4 w-4 animate-float" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-primary-foreground/20 bg-primary-foreground/5 px-8 text-base font-medium text-primary-foreground backdrop-blur-sm transition-all hover:bg-primary-foreground/10"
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
            className="mt-14 flex gap-8 border-t border-primary-foreground/10 pt-6 md:gap-12"
          >
            {[
              { value: "৫০০+", label: "সন্তুষ্ট গ্রাহক" },
              { value: "১০০%", label: "অরিজিনাল" },
              { value: "২৪/৭", label: "সাপোর্ট" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-extrabold text-accent md:text-3xl">{stat.value}</p>
                <p className="mt-0.5 text-xs font-medium text-primary-foreground/50">{stat.label}</p>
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
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-8 w-5 items-start justify-center rounded-full border-2 border-primary-foreground/20 p-1">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroBanner;
