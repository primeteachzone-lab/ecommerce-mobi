import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, CheckCircle, ArrowRight } from "lucide-react";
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
    <section className="relative overflow-hidden bg-primary py-16 md:py-24">
      {/* Decorative */}
      <div className="absolute right-1/4 top-0 h-72 w-72 rounded-full bg-accent/[0.06] blur-[120px]" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-xl text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">নিউজলেটার</span>
          <h2 className="mt-4 font-display text-2xl font-extrabold text-primary-foreground md:text-4xl">
            সর্বশেষ অফার ও আপডেট পান
          </h2>
          <p className="mt-3 text-sm text-primary-foreground/40">
            বিশেষ ছাড়, নতুন প্রোডাক্ট ও টিপস সরাসরি ইমেইলে পান।
          </p>
          <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md gap-3">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="আপনার ইমেইল দিন"
              className="rounded-xl border-primary-foreground/10 bg-primary-foreground/[0.06] text-primary-foreground placeholder:text-primary-foreground/30 focus-visible:ring-accent"
              required
            />
            <Button
              type="submit"
              className="shrink-0 rounded-xl bg-accent px-6 text-accent-foreground shadow-gold hover:bg-accent/90 hover:shadow-gold-lg"
              disabled={submitted}
            >
              {submitted ? (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                  <CheckCircle className="h-5 w-5" />
                </motion.div>
              ) : (
                <Send className="h-5 w-5" />
              )}
            </Button>
          </form>
          <p className="mt-4 text-[11px] text-primary-foreground/25">
            স্প্যাম নেই • যেকোনো সময় আনসাবস্ক্রাইব
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
