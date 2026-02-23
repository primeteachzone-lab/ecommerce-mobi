import { Star } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  { name: "রাফি আহমেদ", text: "অসাধারণ কোয়ালিটির স্মার্টওয়াচ পেয়েছি। ডেলিভারি খুবই দ্রুত ছিল। ধন্যবাদ GadgetGram!", rating: 5 },
  { name: "তানিয়া সুলতানা", text: "Sony ইয়ারবাড কিনেছিলাম, সাউন্ড কোয়ালিটি অসম্ভব ভালো। ১০০% অরিজিনাল প্রোডাক্ট।", rating: 5 },
  { name: "মাহবুবুর রহমান", text: "WhatsApp এ অর্ডার করলাম, পরদিনই ডেলিভারি পেলাম। সার্ভিস চমৎকার!", rating: 4 },
];

const Testimonials = () => (
  <section className="bg-secondary/30 py-16 md:py-24">
    <div className="container">
      <h2 className="mb-2 text-center text-sm font-semibold uppercase tracking-widest text-accent">রিভিউ</h2>
      <p className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">আমাদের কাস্টমাররা যা বলেন</p>
      <div className="grid gap-6 md:grid-cols-3">
        {reviews.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="rounded-xl border bg-card p-6 shadow-sm"
          >
            <div className="mb-3 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, si) => (
                <Star key={si} className={`h-4 w-4 ${si < r.rating ? "fill-accent text-accent" : "text-border"}`} />
              ))}
            </div>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">"{r.text}"</p>
            <p className="text-sm font-semibold text-card-foreground">{r.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
