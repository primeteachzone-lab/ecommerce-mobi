import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Send, CheckCircle } from "lucide-react";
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
    <section className="bg-primary py-16 md:py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-4 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/20">
              <Mail className="h-7 w-7 text-accent" />
            </div>
          </div>
          <h2 className="font-display text-2xl font-extrabold text-primary-foreground md:text-3xl">
            সর্বশেষ অফার ও আপডেট পান
          </h2>
          <p className="mt-3 font-bengali text-sm text-primary-foreground/70">
            আমাদের নিউজলেটারে সাবস্ক্রাইব করুন এবং বিশেষ ছাড়, নতুন প্রোডাক্ট ও টিপস সরাসরি ইমেইলে পান।
          </p>
          <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md gap-3">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="আপনার ইমেইল দিন"
              className="rounded-xl border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-accent"
              required
            />
            <Button
              type="submit"
              className="shrink-0 rounded-xl bg-accent text-accent-foreground hover:bg-accent/90"
              disabled={submitted}
            >
              {submitted ? <CheckCircle className="h-5 w-5" /> : <Send className="h-5 w-5" />}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
