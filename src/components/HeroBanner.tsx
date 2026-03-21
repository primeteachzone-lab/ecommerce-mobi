import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Truck } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import heroBgFallback from "@/assets/hero-banner.jpg";
import heroVideoFallback from "@/assets/hero-video.mp4";
import { useStoreSettings } from "@/hooks/useStoreSettings";

const HeroBanner = () => {
  const { data: settings } = useStoreSettings();
  const hero = settings?.heroBanner;
  const heroBg = hero?.banner_image_url || heroBgFallback;
  const heroVideo = hero?.banner_video_url || heroVideoFallback;

  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  const trustBadges = [
    { icon: Zap, text: "ফাস্ট ডেলিভারি" },
    { icon: Shield, text: "অরিজিনাল গ্যারান্টি" },
    { icon: Truck, text: "ক্যাশ অন ডেলিভারি" },
  ];

  return (
    <section ref={sectionRef} className="relative min-h-[100vh] overflow-hidden bg-primary">
      {/* Split layout */}
      <div className="relative z-10 grid min-h-[100vh] lg:grid-cols-2">
        {/* Left — Content */}
        <motion.div
          style={{ y: contentY }}
          className="flex flex-col justify-center px-6 py-20 sm:px-10 md:px-16 lg:py-0 xl:px-24"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-xs font-bold tracking-wide text-accent">
              {hero?.badge_text || "নতুন কালেকশন এসেছে"}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-black leading-[1.08] text-primary-foreground sm:text-5xl md:text-6xl xl:text-7xl"
          >
            {(hero?.title || "প্রিমিয়াম গ্যাজেট\nএকটি ক্লিকেই").split("\n").map((line, i) => (
              <span key={i} className="block">
                {i === 1 ? (
                  <span className="bg-gradient-to-r from-accent via-amber-300 to-accent bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-x">
                    {line}
                  </span>
                ) : (
                  line
                )}
              </span>
            ))}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 max-w-md text-base leading-relaxed text-primary-foreground/50 md:text-lg"
          >
            {hero?.subtitle || "বিশ্বসেরা ব্র্যান্ডের অরিজিনাল গ্যাজেট, ওয়ারেন্টি সহ আপনার দোরগোড়ায়।"}
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button
              size="lg"
              className="group relative overflow-hidden rounded-full bg-accent px-8 text-base font-bold text-accent-foreground shadow-gold transition-all duration-300 hover:shadow-gold-lg hover:scale-[1.03]"
              onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative">{hero?.cta_text || "শপিং করুন"}</span>
              <ArrowRight className="relative ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-primary-foreground/15 bg-primary-foreground/5 px-8 text-base text-primary-foreground backdrop-blur-md hover:bg-primary-foreground/10 hover:border-primary-foreground/25"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              যোগাযোগ
            </Button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-14 flex flex-wrap gap-6"
          >
            {trustBadges.map((badge, i) => (
              <motion.div
                key={badge.text}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.1 }}
                className="flex items-center gap-2.5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-foreground/[0.06] backdrop-blur-sm">
                  <badge.icon className="h-4 w-4 text-accent" />
                </div>
                <span className="text-xs font-semibold text-primary-foreground/50">{badge.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — Visual */}
        <div className="relative hidden overflow-hidden lg:block">
          {/* Diagonal clip shape */}
          <div className="absolute inset-0" style={{ clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)" }}>
            <motion.div style={{ scale: imageScale }} className="h-full w-full">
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
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-primary/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-primary/20" />
          </div>

          {/* Floating stats card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute bottom-12 left-0 z-20 rounded-2xl border border-primary-foreground/10 bg-primary/80 p-6 backdrop-blur-xl"
          >
            <div className="grid grid-cols-3 gap-8">
              {[
                { value: "৫০০+", label: "সন্তুষ্ট গ্রাহক" },
                { value: "৫০+", label: "ব্র্যান্ড" },
                { value: "৩ বছর", label: "ওয়ারেন্টি" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-2xl font-extrabold text-accent">{stat.value}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground/40">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute right-1/3 top-1/4 h-[500px] w-[500px] rounded-full bg-accent/[0.04] blur-[150px]" />
      <div className="absolute left-0 bottom-0 h-72 w-72 rounded-full bg-primary-foreground/[0.02] blur-[100px]" />

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
};

export default HeroBanner;
