import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, CheckCircle, Bell, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    toast.success("ধন্যবাদ! আপনি সফলভাবে সাবস্ক্রাইব করেছেন।");
    setEmail("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="relative overflow-hidden bg-primary py-24 md:py-32">
      {/* Decorative */}
      <div className="absolute right-1/4 top-0 h-96 w-96 rounded-full bg-accent/[0.08] blur-[150px]" />
      <div className="absolute left-1/3 bottom-0 h-72 w-72 rounded-full bg-accent/[0.05] blur-[120px]" />
      
      {/* Hexagonal pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='69' viewBox='0 0 60 69' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 17.32v34.64L30 69 0 51.96V17.32z' fill='none' stroke='%23f5a623' stroke-width='0.5'/%3E%3C/svg%3E")`,
        backgroundSize: '60px 69px',
      }} />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -(15 + i * 3), 0], opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
          className="absolute rounded-full bg-accent"
          style={{
            width: `${2 + (i % 3)}px`,
            height: `${2 + (i % 3)}px`,
            left: `${15 + i * 13}%`,
            top: `${20 + (i * 15) % 55}%`,
            boxShadow: `0 0 ${6 + i * 2}px hsl(var(--accent) / 0.2)`,
          }}
        />
      ))}

      {/* Wave top */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[98%]">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-12 md:h-16" preserveAspectRatio="none">
          <path d="M0 60L80 53.3C160 47 320 33 480 28C640 23 800 27 960 33.3C1120 40 1280 48 1360 52L1440 56V60H0Z" fill="hsl(var(--primary))"/>
        </svg>
      </div>

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          {/* Icon with glow ring */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.1 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-accent/10 border border-accent/15 shadow-[0_0_40px_hsl(var(--accent)/0.15)]"
          >
            <Bell className="h-9 w-9 text-accent" />
          </motion.div>

          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">নিউজলেটার</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent" />
          </div>

          <h2 className="mt-4 font-display text-3xl font-extrabold text-primary-foreground md:text-4xl lg:text-5xl">
            সর্বশেষ অফার ও আপডেট পান
          </h2>
          <p className="mt-5 text-sm text-primary-foreground/40 leading-relaxed max-w-md mx-auto">
            বিশেষ ছাড়, নতুন প্রোডাক্ট ও টিপস সরাসরি ইমেইলে পান।
          </p>

          {/* Benefit badges */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {[
              { text: "এক্সক্লুসিভ ডিল", emoji: "🎁" },
              { text: "নতুন প্রোডাক্ট আপডেট", emoji: "🆕" },
              { text: "ফ্রি গাইড", emoji: "📖" },
            ].map((item) => (
              <motion.span
                key={item.text}
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex items-center gap-2 rounded-full bg-primary-foreground/[0.05] border border-primary-foreground/[0.08] px-4 py-2.5 text-[11px] font-medium text-primary-foreground/50 transition-colors hover:border-accent/20 hover:bg-primary-foreground/[0.08] cursor-default"
              >
                <span>{item.emoji}</span>
                {item.text}
              </motion.span>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mx-auto mt-10 flex max-w-md gap-3">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="আপনার ইমেইল দিন"
              className="rounded-xl border-primary-foreground/10 bg-primary-foreground/[0.06] text-primary-foreground placeholder:text-primary-foreground/30 focus-visible:ring-accent h-14 text-base"
              required
            />
            <Button
              type="submit"
              className="shrink-0 rounded-xl bg-accent px-8 h-14 text-accent-foreground shadow-[0_4px_30px_hsl(var(--accent)/0.3)] hover:bg-accent/90 hover:shadow-[0_8px_40px_hsl(var(--accent)/0.4)] transition-all duration-300 hover:scale-105"
              disabled={submitted}
            >
              {submitted ? (
                <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring" }}>
                  <CheckCircle className="h-5 w-5" />
                </motion.div>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  <span className="text-sm font-bold">সাবস্ক্রাইব</span>
                </>
              )}
            </Button>
          </form>
          <p className="mt-5 text-[11px] text-primary-foreground/20">
            স্প্যাম নেই • যেকোনো সময় আনসাবস্ক্রাইব করতে পারবেন
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
