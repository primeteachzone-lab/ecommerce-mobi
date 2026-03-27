import { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Truck, Sparkles, ChevronDown } from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useStoreSettings } from "@/hooks/useStoreSettings";
import heroGadgets from "@/assets/hero-gadgets.png";

const HeroBanner = () => {
  const { data: settings } = useStoreSettings();
  const hero = settings?.heroBanner;

  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const [currentWord, setCurrentWord] = useState(0);
  const rotatingWords = ["গ্যাজেট", "ইয়ারবাড", "স্মার্টওয়াচ", "স্পিকার"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % rotatingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const trustBadges = [
    { icon: Zap, text: "ফাস্ট ডেলিভারি", count: "২৪ ঘণ্টা" },
    { icon: Shield, text: "অরিজিনাল গ্যারান্টি", count: "১০০%" },
    { icon: Truck, text: "ক্যাশ অন ডেলিভারি", count: "সারাদেশে" },
  ];

  return (
    <section ref={sectionRef} className="relative min-h-[92vh] sm:min-h-[95vh] overflow-hidden bg-primary">
      {/* Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <div className="absolute inset-0 bg-primary" />
        {/* Animated gradient orbs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-accent/[0.08] blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full bg-accent/[0.06] blur-[100px]"
        />
        {/* Third orb for more depth */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], y: [0, 15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute top-[30%] left-[40%] w-[25vw] h-[25vw] rounded-full bg-accent/[0.04] blur-[80px]"
        />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(hsl(var(--accent)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--accent)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
        {/* Floating geometric shapes */}
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute top-[15%] right-[15%] w-32 h-32 sm:w-48 sm:h-48 border border-accent/10 rounded-2xl" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute bottom-[25%] right-[25%] w-20 h-20 sm:w-32 sm:h-32 border border-accent/[0.06] rounded-full" />
        <motion.div animate={{ rotate: 180 }} transition={{ duration: 35, repeat: Infinity, ease: "linear" }} className="absolute top-[60%] left-[8%] w-16 h-16 border border-accent/[0.04] rounded-lg" />
        
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -30, 0], 
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.3, 1] 
            }}
            transition={{ 
              duration: 4 + i * 0.8, 
              repeat: Infinity, 
              delay: i * 0.5,
              ease: "easeInOut"
            }}
            className="absolute w-1 h-1 rounded-full bg-accent/40"
            style={{
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
          />
        ))}
      </motion.div>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-[20%] top-0 w-[50%] h-full bg-gradient-to-l from-accent/[0.04] to-transparent skew-x-[-12deg]" />
      </div>

      {/* Content */}
      <motion.div style={{ opacity: contentOpacity }} className="relative z-10 flex min-h-[92vh] sm:min-h-[95vh] flex-col justify-between">
        <div className="flex flex-1 items-center">
          <div className="container mx-auto px-5 sm:px-8 md:px-12 lg:px-16 xl:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              {/* Left - Text */}
              <div>
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-5 py-2.5 backdrop-blur-md shadow-[0_0_20px_hsl(var(--accent)/0.1)]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-accent">
                    {hero?.badge_text || "নতুন কালেকশন এসেছে"}
                  </span>
                  <Sparkles className="h-3 w-3 text-accent/60" />
                </motion.div>

                <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="font-display leading-[1.05]">
                  <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-primary-foreground">
                    {hero?.title?.split("\n")[0] || "প্রিমিয়াম"}
                  </span>
                  <span className="mt-3 block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black">
                    <AnimatePresence mode="wait">
                      <motion.span key={currentWord} initial={{ opacity: 0, y: 20, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -20, filter: "blur(8px)" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="inline-block bg-gradient-to-r from-accent via-amber-300 to-accent bg-[length:200%_auto] bg-clip-text text-transparent drop-shadow-[0_0_30px_hsl(var(--accent)/0.3)]" style={{ animation: "gradient-shift 3s linear infinite" }}>
                        {rotatingWords[currentWord]}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="mt-3 block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-primary-foreground/60">
                    {hero?.title?.split("\n")[1] || "একটি ক্লিকেই"}
                  </span>
                </motion.h1>

                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.6 }} className="mt-7 max-w-lg text-base sm:text-lg leading-relaxed text-primary-foreground/40">
                  {hero?.subtitle || "বিশ্বসেরা ব্র্যান্ডের অরিজিনাল গ্যাজেট, ওয়ারেন্টি সহ আপনার দোরগোড়ায়।"}
                </motion.p>

                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.5 }} className="mt-10 flex flex-wrap gap-4">
                  <Button size="lg" className="group relative overflow-hidden rounded-full bg-accent px-10 py-7 text-base font-bold text-accent-foreground transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_hsl(var(--accent)/0.4)]" onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}>
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <span className="relative">{hero?.cta_text || "শপিং করুন"}</span>
                    <ArrowRight className="relative ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full border-primary-foreground/15 bg-primary-foreground/5 px-10 py-7 text-base text-primary-foreground backdrop-blur-md hover:bg-primary-foreground/10 hover:border-accent/30 transition-all duration-300" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                    যোগাযোগ
                  </Button>
                </motion.div>

                {/* Trust badges */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.5 }} className="mt-12 flex flex-wrap gap-6 sm:gap-10">
                  {trustBadges.map((badge, i) => (
                    <motion.div
                      key={badge.text}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.4 + i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 border border-accent/15">
                        <badge.icon className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <span className="block text-xs sm:text-sm font-bold text-primary-foreground/80">{badge.count}</span>
                        <span className="block text-[10px] sm:text-xs text-primary-foreground/30">{badge.text}</span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Right - Product Image */}
              <motion.div
                initial={{ opacity: 0, x: 60, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative hidden lg:flex items-center justify-center"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[70%] h-[70%] rounded-full bg-accent/[0.08] blur-[80px]" />
                </div>
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute w-[90%] h-[90%] rounded-full border border-dashed border-accent/10" />
                <motion.div animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute w-[75%] h-[75%] rounded-full border border-dotted border-accent/[0.06]" />
                {/* Inner glow ring */}
                <motion.div animate={{ rotate: 180 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="absolute w-[60%] h-[60%] rounded-full border border-accent/[0.04]" />
                <motion.img
                  src={heroGadgets}
                  alt="প্রিমিয়াম গ্যাজেট কালেকশন"
                  className="relative z-10 w-full max-w-[560px] drop-shadow-[0_20px_60px_hsl(var(--accent)/0.25)]"
                  animate={{ y: [0, -18, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
                {/* Floating sparkle dots */}
                <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 3, repeat: Infinity }} className="absolute top-[10%] right-[8%] w-3 h-3 rounded-full bg-accent shadow-[0_0_12px_hsl(var(--accent)/0.5)]" />
                <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }} className="absolute bottom-[18%] left-[12%] w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_10px_hsl(var(--accent)/0.4)]" />
                <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.5, 0.15] }} transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }} className="absolute top-[40%] right-[3%] w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_hsl(var(--accent)/0.3)]" />
                
                {/* Price tag floating element */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                  className="absolute bottom-[12%] right-[5%] z-20 rounded-xl bg-card/90 backdrop-blur-md px-4 py-3 shadow-premium-lg border border-accent/20"
                >
                  <p className="text-[10px] font-bold text-accent">🔥 বেস্ট সেলার</p>
                  <p className="text-xs font-extrabold text-card-foreground mt-0.5">৳১,২৫০ থেকে</p>
                </motion.div>
                
                {/* Rating floating element */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                  className="absolute top-[15%] left-[5%] z-20 rounded-xl bg-card/90 backdrop-blur-md px-4 py-3 shadow-premium-lg border border-accent/20"
                >
                  <div className="flex items-center gap-1">
                    <span className="text-accent">★★★★★</span>
                  </div>
                  <p className="text-[10px] text-card-foreground/60 mt-0.5">৩,৫০০+ রিভিউ</p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-28 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] text-primary-foreground/25 font-semibold">স্ক্রল করুন</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="h-4 w-4 text-primary-foreground/20" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-16 md:h-20" preserveAspectRatio="none">
          <path d="M0 32L48 37.3C96 43 192 53 288 56C384 59 480 53 576 42.7C672 32 768 16 864 10.7C960 5 1056 11 1152 21.3C1248 32 1344 48 1392 56L1440 64V80H1392C1344 80 1248 80 1152 80C1056 80 960 80 864 80C768 80 672 80 576 80C480 80 384 80 288 80C192 80 96 80 48 80H0V32Z" fill="hsl(var(--background))"/>
        </svg>
      </div>
    </section>
  );
};

export default HeroBanner;
