import { ShieldCheck, Truck, Headset, RotateCcw, Banknote, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { icon: ShieldCheck, title: "১০০% অরিজিনাল", desc: "সকল প্রোডাক্ট সম্পূর্ণ অরিজিনাল এবং ব্র্যান্ড অথেন্টিক।", num: "01" },
  { icon: Truck, title: "ওয়ারেন্টি সহ ডেলিভারি", desc: "প্রতিটি প্রোডাক্ট ওয়ারেন্টি কার্ড সহ দ্রুত ডেলিভারি।", num: "02" },
  { icon: Headset, title: "২৪/৭ সাপোর্ট", desc: "যেকোনো সমস্যায় আমাদের সাপোর্ট টিম সবসময় আপনার পাশে।", num: "03" },
  { icon: RotateCcw, title: "ইজি রিটার্ন", desc: "প্রোডাক্ট পছন্দ না হলে সহজে রিটার্ন বা এক্সচেঞ্জ।", num: "04" },
  { icon: Banknote, title: "ক্যাশ অন ডেলিভারি", desc: "পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন।", num: "05" },
  { icon: MapPin, title: "সারাদেশে ডেলিভারি", desc: "ঢাকা সহ সারা বাংলাদেশে দ্রুত হোম ডেলিভারি।", num: "06" },
];

const WhyChooseUs = () => (
  <section className="relative overflow-hidden bg-primary py-20 md:py-28">
    {/* Decorative */}
    <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-accent/[0.04] blur-[150px]" />
    <div className="absolute left-0 bottom-0 h-80 w-80 rounded-full bg-primary-foreground/[0.02] blur-[120px]" />

    <div className="container relative">
      {/* Header */}
      <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-[0.3em] text-accent"
          >
            বিশ্বাসযোগ্যতা
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 font-display text-3xl font-extrabold text-primary-foreground md:text-4xl lg:text-5xl"
          >
            কেন আমাদের কাছ থেকে কিনবেন?
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-sm text-sm text-primary-foreground/40 md:text-right"
        >
          বিশ্বস্ততা ও গুণগত মানের প্রতি আমাদের অবিচল প্রতিশ্রুতি।
        </motion.p>
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-2xl border border-primary-foreground/[0.06] bg-primary-foreground/[0.03] p-7 transition-all duration-500 hover:border-accent/15 hover:bg-primary-foreground/[0.06]"
          >
            {/* Number watermark */}
            <span className="absolute -right-2 -top-4 font-display text-7xl font-black text-primary-foreground/[0.03] transition-colors duration-500 group-hover:text-accent/[0.06]">
              {item.num}
            </span>

            <div className="relative flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 transition-all duration-500 group-hover:bg-accent/20 group-hover:scale-110">
                <item.icon className="h-5 w-5 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-base font-bold text-primary-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/40">{item.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-14 flex justify-center"
      >
        <button
          className="group flex items-center gap-3 rounded-full border border-accent/20 bg-accent/[0.08] px-8 py-4 text-sm font-bold text-accent transition-all duration-300 hover:bg-accent/15 hover:border-accent/30 hover:scale-[1.02]"
          onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
        >
          শপিং শুরু করুন
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
      </motion.div>
    </div>
  </section>
);

export default WhyChooseUs;
