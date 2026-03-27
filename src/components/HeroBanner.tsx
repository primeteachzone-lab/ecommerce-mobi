import { useRef, useEffect, useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Truck, Sparkles, ChevronDown, Star, Users, ShoppingBag } from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useStoreSettings } from "@/hooks/useStoreSettings";
import heroGadgets from "@/assets/hero-gadgets.png";

const HeroBanner = () => {
  const { data: settings } = useStoreSettings();
  const hero = settings?.heroBanner;

  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.4], [0, 60]);

  const [currentWord, setCurrentWord] = useState(0);
  const rotatingWords = ["গ্যাজেট", "ইয়ারবাড", "স্মার্টওয়াচ", "স্পিকার"];
  const wordEmojis = ["🎯", "🎧", "⌚", "🔊"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % rotatingWords.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // Fake live visitor count
  const [visitors, setVisitors] = useState(47);
  useEffect(() => {
    const interval = setInterval(() => {
      setVisitors((prev) => prev + Math.floor(Math.random() * 3) - 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const trustBadges = [
    { icon: Zap, text: "ফাস্ট ডেলিভারি", count: "২৪ ঘণ্টা" },
    { icon: Shield, text: "অরিজিনাল গ্যারান্টি", count: "১০০%" },
    { icon: Truck, text: "ক্যাশ অন ডেলিভারি", count: "সারাদেশে" },
  ];

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden bg-primary">
      {/* === BACKGROUND LAYER === */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <div className="absolute inset-0 bg-primary" />

        {/* Cinematic gradient orbs with richer colors */}
        <motion.div
          animate={{ scale: [1, 1.3, 1], x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-25%] right-[-15%] w-[65vw] h-[65vw] rounded-full bg-accent/[0.1] blur-[150px]"
        />
        <motion.div
          animate={{ scale: [1, 1.4, 1], x: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-[-15%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-accent/[0.07] blur-[130px]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], y: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 5 }}
          className="absolute top-[35%] left-[30%] w-[30vw] h-[30vw] rounded-full bg-blue-500/[0.03] blur-[100px]"
        />

        {/* Diagonal light beam */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", repeatDelay: 4 }}
            className="absolute top-0 -left-1/2 w-1/4 h-full bg-gradient-to-r from-transparent via-accent/[0.04] to-transparent skew-x-[-20deg]"
          />
        </div>

        {/* Hexagonal pattern overlay */}
        <div className="absolute inset-0 opacity-[0.025]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='69' viewBox='0 0 60 69' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 17.32v34.64L30 69 0 51.96V17.32z' fill='none' stroke='%23f5a623' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 69px',
        }} />

        {/* Floating geometric shapes — more variety */}
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="absolute top-[12%] right-[12%] w-40 h-40 sm:w-56 sm:h-56 border border-accent/[0.08] rounded-3xl" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute bottom-[20%] right-[30%] w-24 h-24 sm:w-36 sm:h-36 border border-accent/[0.05] rounded-full" />
        <motion.div animate={{ rotate: 180 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} className="absolute top-[55%] left-[5%] w-20 h-20 border border-accent/[0.04] rounded-xl" />
        {/* Diamond shape */}
        <motion.div animate={{ rotate: [45, 225] }} transition={{ duration: 35, repeat: Infinity, ease: "linear" }} className="absolute top-[30%] right-[5%] w-16 h-16 border border-accent/[0.06] rounded-md" />

        {/* Floating particles — more varied */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -(20 + i * 5), 0],
              opacity: [0.15, 0.5 + (i % 3) * 0.15, 0.15],
              scale: [1, 1.2 + (i % 2) * 0.3, 1],
            }}
            transition={{
              duration: 3.5 + i * 0.6,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-accent"
            style={{
              width: `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
              left: `${8 + i * 9}%`,
              top: `${15 + (i * 17) % 65}%`,
              boxShadow: `0 0 ${4 + i * 2}px hsl(var(--accent) / ${0.15 + (i % 3) * 0.1})`,
            }}
          />
        ))}
      </motion.div>

      {/* Skewed accent strip */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-[25%] top-0 w-[55%] h-full bg-gradient-to-l from-accent/[0.035] to-transparent skew-x-[-12deg]" />
      </div>

      {/* === CONTENT LAYER === */}
      <motion.div style={{ opacity: contentOpacity, y: contentY }} className="relative z-10 flex min-h-screen flex-col">
        <div className="flex flex-1 items-center">
          <div className="container mx-auto px-5 sm:px-8 md:px-12 lg:px-16 xl:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
              {/* === LEFT — TEXT CONTENT === */}
              <div className="pt-20 lg:pt-0">
                {/* Live visitors badge */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-success/20 bg-success/10 px-4 py-2 backdrop-blur-md"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                  </span>
                  <Users className="h-3 w-3 text-success" />
                  <span className="text-[10px] font-bold text-success">
                    {visitors} জন এখন ব্রাউজ করছেন
                  </span>
                </motion.div>

                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-5 py-2.5 backdrop-blur-md shadow-[0_0_25px_hsl(var(--accent)/0.12)]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-accent" />
                  <span className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-accent">
                    {hero?.badge_text || "নতুন কালেকশন এসেছে"}
                  </span>
                </motion.div>

                {/* Headline — staggered reveal */}
                <motion.h1 className="font-display leading-[1.02]">
                  <motion.span
                    initial={{ opacity: 0, y: 40, clipPath: "inset(0 0 100% 0)" }}
                    animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                    transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-primary-foreground"
                  >
                    {hero?.title?.split("\n")[0] || "প্রিমিয়াম"}
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 40, clipPath: "inset(0 0 100% 0)" }}
                    animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                    transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-2 sm:mt-3 flex items-center gap-3 sm:gap-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black"
                  >
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={currentWord}
                        initial={{ opacity: 0, y: 30, filter: "blur(10px)", scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
                        exit={{ opacity: 0, y: -30, filter: "blur(10px)", scale: 0.95 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-block bg-gradient-to-r from-accent via-amber-300 to-accent bg-[length:200%_auto] bg-clip-text text-transparent"
                        style={{ animation: "gradient-shift 3s linear infinite" }}
                      >
                        {rotatingWords[currentWord]}
                      </motion.span>
                    </AnimatePresence>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={currentWord}
                        initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.5, rotate: 20 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="text-2xl sm:text-3xl md:text-4xl"
                      >
                        {wordEmojis[currentWord]}
                      </motion.span>
                    </AnimatePresence>
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 40, clipPath: "inset(0 0 100% 0)" }}
                    animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                    transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-2 sm:mt-3 block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-primary-foreground/50"
                  >
                    {hero?.title?.split("\n")[1] || "একটি ক্লিকেই"}
                  </motion.span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="mt-8 max-w-lg text-base sm:text-lg leading-[1.8] text-primary-foreground/35"
                >
                  {hero?.subtitle || "বিশ্বসেরা ব্র্যান্ডের অরিজিনাল গ্যাজেট, ওয়ারেন্টি সহ আপনার দোরগোড়ায়।"}
                </motion.p>

                {/* CTA buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                  className="mt-10 flex flex-wrap items-center gap-4"
                >
                  <Button
                    size="lg"
                    className="group relative overflow-hidden rounded-full bg-accent px-10 py-7 text-base font-bold text-accent-foreground transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_0_50px_hsl(var(--accent)/0.4)]"
                    onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    {/* Shimmer effect */}
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <ShoppingBag className="relative mr-2 h-5 w-5" />
                    <span className="relative">{hero?.cta_text || "শপিং করুন"}</span>
                    <ArrowRight className="relative ml-2 h-5 w-5 transition-transform group-hover:translate-x-1.5" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full border-primary-foreground/15 bg-primary-foreground/5 px-10 py-7 text-base text-primary-foreground backdrop-blur-md hover:bg-primary-foreground/10 hover:border-accent/30 transition-all duration-300"
                    onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    যোগাযোগ
                  </Button>
                </motion.div>

                {/* Trust badges — glass card style */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5, duration: 0.5 }}
                  className="mt-12 flex flex-wrap gap-4"
                >
                  {trustBadges.map((badge, i) => (
                    <motion.div
                      key={badge.text}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.6 + i * 0.12 }}
                      whileHover={{ y: -3, scale: 1.03 }}
                      className="flex items-center gap-3 rounded-2xl border border-primary-foreground/[0.06] bg-primary-foreground/[0.03] px-5 py-3.5 backdrop-blur-md transition-all duration-300 hover:border-accent/20 hover:bg-primary-foreground/[0.06]"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15">
                        <badge.icon className="h-4.5 w-4.5 text-accent" />
                      </div>
                      <div>
                        <span className="block text-xs sm:text-sm font-extrabold text-primary-foreground/80">{badge.count}</span>
                        <span className="block text-[10px] text-primary-foreground/30">{badge.text}</span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* === RIGHT — PRODUCT SHOWCASE === */}
              <motion.div
                initial={{ opacity: 0, x: 80, scale: 0.85 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative hidden lg:flex items-center justify-center min-h-[500px]"
              >
                {/* Radial glow behind product */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-[65%] h-[65%] rounded-full bg-accent/[0.1] blur-[100px]"
                  />
                </div>

                {/* Orbiting rings */}
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute w-[92%] h-[92%] rounded-full border border-dashed border-accent/[0.08]" />
                <motion.div animate={{ rotate: -360 }} transition={{ duration: 35, repeat: Infinity, ease: "linear" }} className="absolute w-[78%] h-[78%] rounded-full border border-dotted border-accent/[0.05]" />
                <motion.div animate={{ rotate: 180 }} transition={{ duration: 45, repeat: Infinity, ease: "linear" }} className="absolute w-[62%] h-[62%] rounded-full border border-accent/[0.03]" />

                {/* Main product image */}
                <motion.img
                  src={heroGadgets}
                  alt="প্রিমিয়াম গ্যাজেট কালেকশন"
                  className="relative z-10 w-full max-w-[580px] drop-shadow-[0_30px_80px_hsl(var(--accent)/0.3)]"
                  animate={{ y: [0, -20, 0], rotate: [0, 1, 0, -1, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Floating info cards */}
                {/* Best seller card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 1.5, ease: "easeInOut" }}
                  className="absolute bottom-[8%] right-[2%] z-20 rounded-2xl bg-card/95 backdrop-blur-xl px-5 py-4 shadow-premium-xl border border-accent/15"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-sm">🔥</span>
                    <p className="text-[11px] font-bold text-accent">বেস্ট সেলার</p>
                  </div>
                  <p className="text-base font-extrabold text-card-foreground">৳১,২৫০ থেকে</p>
                  <div className="mt-2 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-accent text-accent" />
                    ))}
                    <span className="ml-1 text-[10px] text-muted-foreground/50">(২৪০+)</span>
                  </div>
                </motion.div>

                {/* Rating / review card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 2, ease: "easeInOut" }}
                  className="absolute top-[10%] left-[0%] z-20 rounded-2xl bg-card/95 backdrop-blur-xl px-5 py-4 shadow-premium-xl border border-accent/15"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15">
                      <Users className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-base font-extrabold text-card-foreground">৩,৫০০+</p>
                      <p className="text-[10px] text-muted-foreground/50">সন্তুষ্ট কাস্টমার</p>
                    </div>
                  </div>
                </motion.div>

                {/* Delivery card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1, x: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 2.5, ease: "easeInOut" }}
                  className="absolute top-[45%] right-[-5%] z-20 rounded-2xl bg-success/90 backdrop-blur-xl px-4 py-3 shadow-lg"
                >
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-success-foreground" />
                    <span className="text-[11px] font-bold text-success-foreground">ফ্রি ডেলিভারি</span>
                  </div>
                </motion.div>

                {/* Sparkle dots — more dynamic */}
                {[
                  { top: "8%", right: "10%", size: 4, delay: 0 },
                  { bottom: "22%", left: "8%", size: 3, delay: 1 },
                  { top: "38%", right: "0%", size: 2.5, delay: 0.5 },
                  { top: "65%", left: "3%", size: 2, delay: 1.5 },
                  { bottom: "35%", right: "15%", size: 3.5, delay: 2 },
                ].map((dot, i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.7, 0.2] }}
                    transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: dot.delay }}
                    className="absolute rounded-full bg-accent"
                    style={{
                      ...dot,
                      width: `${dot.size * 3}px`,
                      height: `${dot.size * 3}px`,
                      boxShadow: `0 0 ${dot.size * 4}px hsl(var(--accent) / 0.4)`,
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30"
        >
          <span className="text-[9px] uppercase tracking-[0.25em] text-primary-foreground/20 font-semibold">স্ক্রল করুন</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex h-8 w-5 items-start justify-center rounded-full border border-primary-foreground/15 pt-1.5"
          >
            <motion.div
              animate={{ opacity: [1, 0], y: [0, 6] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="h-1.5 w-1 rounded-full bg-accent/60"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-16 md:h-24" preserveAspectRatio="none">
          <path d="M0 40L40 36C80 32 160 24 240 28C320 32 400 48 480 52C560 56 640 48 720 40C800 32 880 24 960 20C1040 16 1120 16 1200 24C1280 32 1360 48 1400 56L1440 64V100H0Z" fill="hsl(var(--background))"/>
        </svg>
      </div>
    </section>
  );
};

export default HeroBanner;
