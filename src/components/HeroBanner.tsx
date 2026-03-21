import { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Truck, ChevronDown } from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import heroBgFallback from "@/assets/hero-banner.jpg";
import heroVideoFallback from "@/assets/hero-video.mp4";
import { useStoreSettings } from "@/hooks/useStoreSettings";

const letterVariants = {
  hidden: { opacity: 0, y: 60, rotateX: -90 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.6,
      delay: 0.4 + i * 0.04,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

const AnimatedText = ({ text, className }: { text: string; className?: string }) => (
  <span className={className}>
    {text.split("").map((char, i) => (
      <motion.span
        key={i}
        custom={i}
        variants={letterVariants}
        initial="hidden"
        animate="visible"
        className="inline-block"
        style={{ perspective: 600 }}
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </span>
);

const HeroBanner = () => {
  const { data: settings } = useStoreSettings();
  const hero = settings?.heroBanner;
  const heroBg = hero?.banner_image_url || heroBgFallback;
  const heroVideo = hero?.banner_video_url || heroVideoFallback;

  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 0.7]);

  const [currentWord, setCurrentWord] = useState(0);
  const rotatingWords = ["গ্যাজেট", "ইয়ারবাড", "স্মার্টওয়াচ", "স্পিকার"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % rotatingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const trustBadges = [
    { icon: Zap, text: "ফাস্ট ডেলিভারি", detail: "২৪ ঘণ্টায়" },
    { icon: Shield, text: "অরিজিনাল গ্যারান্টি", detail: "১০০%" },
    { icon: Truck, text: "ক্যাশ অন ডেলিভারি", detail: "সারাদেশে" },
  ];

  return (
    <section ref={sectionRef} className="relative min-h-[100vh] overflow-hidden bg-primary">
      {/* Full-screen video background */}
      <motion.div style={{ scale: imageScale }} className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={heroBg}
          className="h-full w-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      </motion.div>

      {/* Overlay layers */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-primary"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-primary/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-transparent to-primary/40" />

      {/* Grain texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />

      {/* Decorative accent lines */}
      <div className="absolute top-0 left-[15%] h-full w-px bg-gradient-to-b from-transparent via-accent/10 to-transparent" />
      <div className="absolute top-0 right-[25%] h-full w-px bg-gradient-to-b from-transparent via-accent/5 to-transparent hidden lg:block" />

      {/* Main content */}
      <div className="relative z-10 flex min-h-[100vh] flex-col">
        <div className="flex flex-1 items-center">
          <div className="container mx-auto px-6 sm:px-10 md:px-16 xl:px-24">
            <div className="max-w-3xl">
              {/* Top badge */}
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5 backdrop-blur-md"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="text-[11px] font-bold tracking-widest uppercase text-accent">
                  {hero?.badge_text || "নতুন কালেকশন এসেছে"}
                </span>
              </motion.div>

              {/* Main heading — letter by letter animation */}
              <h1 className="font-display leading-[1.05]">
                <AnimatedText
                  text={hero?.title?.split("\n")[0] || "প্রিমিয়াম"}
                  className="block text-4xl font-black text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
                />
                {/* Rotating word */}
                <span className="mt-2 block text-4xl font-black sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentWord}
                      initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -40, filter: "blur(8px)" }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block bg-gradient-to-r from-accent via-amber-300 to-accent bg-[length:200%_auto] bg-clip-text text-transparent"
                      style={{ animation: "gradient-shift 3s linear infinite" }}
                    >
                      {rotatingWords[currentWord]}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <AnimatedText
                  text={hero?.title?.split("\n")[1] || "একটি ক্লিকেই"}
                  className="mt-1 block text-4xl font-black text-primary-foreground/80 sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
                />
              </h1>

              {/* Subtitle with reveal line */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="mt-8 flex items-start gap-4"
              >
                <div className="mt-2 h-12 w-px bg-gradient-to-b from-accent to-transparent" />
                <p className="max-w-md text-sm leading-relaxed text-primary-foreground/50 md:text-base lg:text-lg">
                  {hero?.subtitle || "বিশ্বসেরা ব্র্যান্ডের অরিজিনাল গ্যাজেট, ওয়ারেন্টি সহ আপনার দোরগোড়ায়।"}
                </p>
              </motion.div>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="mt-10 flex flex-wrap gap-4"
              >
                <Button
                  size="lg"
                  className="group relative overflow-hidden rounded-full bg-accent px-10 py-6 text-base font-bold text-accent-foreground transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_hsl(var(--accent)/0.4)]"
                  onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  <span className="relative">{hero?.cta_text || "শপিং করুন"}</span>
                  <ArrowRight className="relative ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-primary-foreground/15 bg-primary-foreground/5 px-10 py-6 text-base text-primary-foreground backdrop-blur-md hover:bg-primary-foreground/10 hover:border-accent/30"
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  যোগাযোগ
                </Button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom bar — Trust badges + Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="relative z-10 border-t border-primary-foreground/[0.06] bg-primary/40 backdrop-blur-xl"
        >
          <div className="container mx-auto px-6 sm:px-10 md:px-16 xl:px-24">
            <div className="flex flex-wrap items-center justify-between gap-4 py-5">
              {/* Trust badges */}
              <div className="flex flex-wrap gap-6 sm:gap-8">
                {trustBadges.map((badge, i) => (
                  <motion.div
                    key={badge.text}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.7 + i * 0.1 }}
                    className="group flex items-center gap-3"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 transition-colors group-hover:bg-accent/20">
                      <badge.icon className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-primary-foreground/70">{badge.text}</p>
                      <p className="text-[10px] font-medium text-accent/70">{badge.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Stats */}
              <div className="hidden gap-8 lg:flex">
                {[
                  { value: "৫০০+", label: "সন্তুষ্ট গ্রাহক" },
                  { value: "৫০+", label: "ব্র্যান্ড" },
                  { value: "৩ বছর", label: "ওয়ারেন্টি" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-display text-xl font-extrabold text-accent">{stat.value}</p>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-primary-foreground/40">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-28 left-1/2 z-20 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="h-5 w-5 text-primary-foreground/30" />
        </motion.div>
      </motion.div>

      {/* Decorative glows */}
      <div className="absolute right-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-accent/[0.03] blur-[180px]" />
      <div className="absolute -left-20 bottom-1/4 h-80 w-80 rounded-full bg-accent/[0.02] blur-[120px]" />

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
};

export default HeroBanner;
