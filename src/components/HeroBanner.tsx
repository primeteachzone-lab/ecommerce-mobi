import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-banner.jpg";
import heroVideo from "@/assets/hero-video.mp4";

const AnimatedCounter = ({ target, suffix = "" }: { target: string; suffix?: string }) => {
  const [display, setDisplay] = useState("০");
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated.current) {
        hasAnimated.current = true;
        // Simple reveal animation
        const steps = 12;
        let step = 0;
        const interval = setInterval(() => {
          step++;
          if (step >= steps) {
            setDisplay(target);
            clearInterval(interval);
          } else {
            // Show random bengali digits
            const digits = "০১২৩৪৫৬৭৮৯";
            setDisplay(target.split("").map(c => digits.includes(c) ? digits[Math.floor(Math.random() * 10)] : c).join(""));
          }
        }, 50);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <div ref={ref}>{display}{suffix}</div>;
};

const HeroBanner = () => {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden">
      {/* Video Background */}
      <video autoPlay loop muted playsInline poster={heroBg} className="absolute inset-0 h-full w-full object-cover">
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Multi-layer gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-primary/30" />

      {/* Floating decorative shapes */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[15%] top-[20%] h-32 w-32 rounded-3xl border border-accent/10 bg-accent/5 blur-[1px]"
      />
      <motion.div
        animate={{ y: [0, 15, 0], rotate: [0, -3, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute right-[25%] bottom-[25%] h-20 w-20 rounded-full border border-primary-foreground/5 bg-primary-foreground/3"
      />
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute right-[8%] top-[45%] h-16 w-16 rounded-2xl border border-accent/8 bg-accent/3 rotate-45"
      />

      {/* Glow orbs */}
      <div className="absolute right-10 top-1/4 h-96 w-96 rounded-full bg-accent/8 blur-[120px]" />
      <div className="absolute bottom-1/3 left-1/3 h-64 w-64 rounded-full bg-accent/5 blur-[100px]" />

      <div className="container relative z-10 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          {/* Badge with glow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="relative mb-8 inline-flex items-center gap-2 overflow-hidden rounded-full border border-accent/25 bg-accent/10 px-5 py-2 text-sm font-semibold text-accent shadow-[0_0_20px_-4px_hsl(var(--accent)/0.3)] backdrop-blur-md"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/15 to-transparent animate-shimmer bg-[length:200%_100%]" />
            <Sparkles className="relative z-10 h-3.5 w-3.5" />
            <span className="relative z-10">প্রিমিয়াম কালেকশন ২০২৬</span>
          </motion.div>

          <h1 className="font-display text-5xl font-extrabold leading-[1.05] text-primary-foreground sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            টেকনোলজির
            <br />
            <span className="bg-gradient-to-r from-accent via-amber-300 to-accent bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-x">
              নতুন সংজ্ঞা
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-7 max-w-lg text-lg font-light leading-relaxed text-primary-foreground/65 md:text-xl"
          >
            আধুনিক গ্যাজেট যা আপনার লাইফস্টাইলকে সম্পূর্ণ বদলে দেবে।
            <br className="hidden md:block" />
            প্রিমিয়াম কোয়ালিটি, বিশ্বস্ত সার্ভিস।
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              className="group rounded-full bg-accent px-8 text-base font-bold text-accent-foreground shadow-gold transition-all duration-300 hover:bg-accent/90 hover:shadow-gold-lg hover:scale-[1.02]"
              onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
            >
              এক্সপ্লোর করুন
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="group rounded-full border-primary-foreground/15 bg-primary-foreground/5 px-8 text-base font-medium text-primary-foreground backdrop-blur-md transition-all duration-300 hover:bg-primary-foreground/10 hover:border-primary-foreground/25"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              যোগাযোগ করুন
              <ArrowDown className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </Button>
          </motion.div>

          {/* Stats with animated counter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-16 grid grid-cols-3 gap-6 border-t border-primary-foreground/10 pt-8 md:grid-cols-6 md:gap-8"
          >
            {[
              { value: "৫০০+", label: "সন্তুষ্ট গ্রাহক" },
              { value: "১০০%", label: "অরিজিনাল" },
              { value: "২৪/৭", label: "সাপোর্ট" },
              { value: "১০,০০০+", label: "প্রোডাক্ট সোল্ড" },
              { value: "৩ বছর", label: "ওয়ারেন্টি" },
              { value: "৫০+", label: "ব্র্যান্ড" },
            ].map((stat) => (
              <div key={stat.label} className="group">
                <p className="font-display text-2xl font-extrabold text-accent md:text-3xl">
                  <AnimatedCounter target={stat.value} />
                </p>
                <p className="mt-1 text-[11px] font-medium tracking-wide text-primary-foreground/45 transition-colors duration-300 group-hover:text-primary-foreground/70">
                  {stat.label}
                </p>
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
