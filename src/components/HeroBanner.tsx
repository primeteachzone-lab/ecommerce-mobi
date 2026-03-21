import { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Truck } from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useStoreSettings } from "@/hooks/useStoreSettings";
import heroGadgets from "@/assets/hero-gadgets.png";

const HeroBanner = () => {
  const { data: settings } = useStoreSettings();
  const hero = settings?.heroBanner;

  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const [currentWord, setCurrentWord] = useState(0);
  const rotatingWords = ["গ্যাজেট", "ইয়ারবাড", "স্মার্টওয়াচ", "স্পিকার"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % rotatingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const trustBadges = [
    { icon: Zap, text: "ফাস্ট ডেলিভারি" },
    { icon: Shield, text: "অরিজিনাল গ্যারান্টি" },
    { icon: Truck, text: "ক্যাশ অন ডেলিভারি" },
  ];

  return (
    <section ref={sectionRef} className="relative min-h-[85vh] sm:min-h-[90vh] overflow-hidden bg-primary">
      {/* Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <div className="absolute inset-0 bg-primary" />
        <div className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-accent/[0.07] blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full bg-accent/[0.05] blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: `linear-gradient(hsl(var(--accent)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--accent)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute top-[15%] right-[15%] w-32 h-32 sm:w-48 sm:h-48 border border-accent/10 rounded-2xl" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute bottom-[25%] right-[25%] w-20 h-20 sm:w-32 sm:h-32 border border-accent/[0.06] rounded-full" />
      </motion.div>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-[20%] top-0 w-[50%] h-full bg-gradient-to-l from-accent/[0.04] to-transparent skew-x-[-12deg]" />
      </div>

      {/* Content - Split Layout */}
      <div className="relative z-10 flex min-h-[85vh] sm:min-h-[90vh] flex-col justify-between">
        <div className="flex flex-1 items-center">
          <div className="container mx-auto px-5 sm:px-8 md:px-12 lg:px-16 xl:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Left - Text */}
              <div>
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3.5 py-1.5 backdrop-blur-md">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-accent">
                    {hero?.badge_text || "নতুন কালেকশন এসেছে"}
                  </span>
                </motion.div>

                <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="font-display leading-[1.1]">
                  <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-primary-foreground">
                    {hero?.title?.split("\n")[0] || "প্রিমিয়াম"}
                  </span>
                  <span className="mt-1 block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black">
                    <AnimatePresence mode="wait">
                      <motion.span key={currentWord} initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -20, filter: "blur(6px)" }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="inline-block bg-gradient-to-r from-accent via-amber-300 to-accent bg-[length:200%_auto] bg-clip-text text-transparent" style={{ animation: "gradient-shift 3s linear infinite" }}>
                        {rotatingWords[currentWord]}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="mt-1 block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-primary-foreground/70">
                    {hero?.title?.split("\n")[1] || "একটি ক্লিকেই"}
                  </span>
                </motion.h1>

                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.6 }} className="mt-5 max-w-md text-xs sm:text-sm leading-relaxed text-primary-foreground/45">
                  {hero?.subtitle || "বিশ্বসেরা ব্র্যান্ডের অরিজিনাল গ্যাজেট, ওয়ারেন্টি সহ আপনার দোরগোড়ায়।"}
                </motion.p>

                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.5 }} className="mt-7 flex flex-wrap gap-3">
                  <Button size="lg" className="group relative overflow-hidden rounded-full bg-accent px-8 py-5 text-sm font-bold text-accent-foreground transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_30px_hsl(var(--accent)/0.3)]" onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}>
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <span className="relative">{hero?.cta_text || "শপিং করুন"}</span>
                    <ArrowRight className="relative ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full border-primary-foreground/15 bg-primary-foreground/5 px-8 py-5 text-sm text-primary-foreground backdrop-blur-md hover:bg-primary-foreground/10 hover:border-accent/30" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                    যোগাযোগ
                  </Button>
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.5 }} className="mt-8 flex flex-wrap gap-4 sm:gap-6">
                  {trustBadges.map((badge) => (
                    <div key={badge.text} className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/10">
                        <badge.icon className="h-3.5 w-3.5 text-accent" />
                      </div>
                      <span className="text-[10px] sm:text-xs font-medium text-primary-foreground/50">{badge.text}</span>
                    </div>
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
                <motion.img
                  src={heroGadgets}
                  alt="প্রিমিয়াম গ্যাজেট কালেকশন"
                  className="relative z-10 w-full max-w-[480px] drop-shadow-[0_20px_60px_hsl(var(--accent)/0.15)]"
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 3, repeat: Infinity }} className="absolute top-[15%] right-[10%] w-2 h-2 rounded-full bg-accent" />
                <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }} className="absolute bottom-[20%] left-[15%] w-1.5 h-1.5 rounded-full bg-accent" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
};

export default HeroBanner;
