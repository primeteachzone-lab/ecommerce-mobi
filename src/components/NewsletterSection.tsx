import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, CheckCircle, Mail, Gift } from "lucide-react";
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
    <section className="relative overflow-hidden bg-primary py-20 md:py-28">
      {/* Decorative */}
      <div className="absolute right-1/4 top-0 h-80 w-80 rounded-full bg-accent/[0.06] blur-[120px]" />
      <div className="absolute left-1/3 bottom-0 h-64 w-64 rounded-full bg-accent/[0.04] blur-[100px]" />
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle, hsl(var(--accent)) 1px, transparent 1px)`,
        backgroundSize: '48px 48px',
      }} />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.1 }}
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 border border-accent/15"
          >
            <Mail className="h-7 w-7 text-accent" />
          </motion.div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">নিউজলেটার</span>
          <h2 className="mt-4 font-display text-2xl font-extrabold text-primary-foreground md:text-4xl lg:text-5xl">
            সর্বশেষ অফার ও আপডেট পান
          </h2>
          <p className="mt-4 text-sm text-primary-foreground/40 leading-relaxed">
            বিশেষ ছাড়, নতুন প্রোডাক্ট ও টিপস সরাসরি ইমেইলে পান।
          </p>

          {/* Benefit badges */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {["এক্সক্লুসিভ ডিল", "নতুন প্রোডাক্ট আপডেট", "ফ্রি গাইড"].map((item) => (
              <span key={item} className="flex items-center gap-1.5 rounded-full bg-primary-foreground/[0.05] px-3 py-1.5 text-[11px] text-primary-foreground/40">
                <Gift className="h-3 w-3 text-accent/60" />
                {item}
              </span>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md gap-3">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="আপনার ইমেইল দিন"
              className="rounded-xl border-primary-foreground/10 bg-primary-foreground/[0.06] text-primary-foreground placeholder:text-primary-foreground/30 focus-visible:ring-accent h-12"
              required
            />
            <Button
              type="submit"
              className="shrink-0 rounded-xl bg-accent px-8 h-12 text-accent-foreground shadow-gold hover:bg-accent/90 hover:shadow-gold-lg transition-all duration-300 hover:scale-105"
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
          <p className="mt-4 text-[11px] text-primary-foreground/25">
            স্প্যাম নেই • যেকোনো সময় আনসাবস্ক্রাইব করতে পারবেন
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
