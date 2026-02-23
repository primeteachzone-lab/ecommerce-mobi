import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  { name: "রাফি আহমেদ", role: "সফটওয়্যার ইঞ্জিনিয়ার", text: "অসাধারণ কোয়ালিটির স্মার্টওয়াচ পেয়েছি। ডেলিভারি খুবই দ্রুত ছিল। ধন্যবাদ GadgetGram!", rating: 5 },
  { name: "তানিয়া সুলতানা", role: "গ্রাফিক ডিজাইনার", text: "Sony ইয়ারবাড কিনেছিলাম, সাউন্ড কোয়ালিটি অসম্ভব ভালো। ১০০% অরিজিনাল প্রোডাক্ট পেয়েছি।", rating: 5 },
  { name: "মাহবুবুর রহমান", role: "উদ্যোক্তা", text: "WhatsApp এ অর্ডার করলাম, পরদিনই ডেলিভারি পেলাম। সার্ভিস এবং প্রোডাক্ট দুটোই চমৎকার!", rating: 4 },
];

const Testimonials = () => (
  <section className="py-20 md:py-28">
    <div className="container">
      <div className="mx-auto mb-16 max-w-xl text-center">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
        >
          রিভিউ
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-5 font-display text-3xl font-extrabold text-foreground md:text-5xl"
        >
          আমাদের কাস্টমাররা যা বলেন
        </motion.h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {reviews.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-2xl border border-border/40 bg-card p-7 shadow-premium transition-all duration-500 hover:shadow-card-hover hover:border-border/60 md:p-8"
          >
            {/* Quote icon */}
            <Quote className="mb-5 h-8 w-8 text-accent/15" />

            {/* Stars */}
            <div className="mb-4 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, si) => (
                <Star key={si} className={`h-4 w-4 ${si < r.rating ? "fill-accent text-accent" : "text-border"}`} />
              ))}
            </div>

            <p className="mb-6 font-bengali text-sm leading-relaxed text-muted-foreground">"{r.text}"</p>

            <div className="flex items-center gap-3 border-t border-border/30 pt-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-accent/20 to-accent/5 font-display text-sm font-bold text-accent">
                {r.name.charAt(0)}
              </div>
              <div>
                <p className="font-display text-sm font-bold text-card-foreground">{r.name}</p>
                <p className="text-xs text-muted-foreground/70">{r.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
