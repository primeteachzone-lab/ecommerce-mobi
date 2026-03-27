import { ShieldCheck, Truck, Headset, RotateCcw, Banknote, MapPin, ArrowRight, Award } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { icon: ShieldCheck, title: "১০০% অরিজিনাল", desc: "সকল প্রোডাক্ট সম্পূর্ণ অরিজিনাল এবং ব্র্যান্ড অথেন্টিক।", num: "01", color: "from-blue-500/15 to-blue-500/5", emoji: "🛡️" },
  { icon: Truck, title: "ওয়ারেন্টি সহ ডেলিভারি", desc: "প্রতিটি প্রোডাক্ট ওয়ারেন্টি কার্ড সহ দ্রুত ডেলিভারি।", num: "02", color: "from-emerald-500/15 to-emerald-500/5", emoji: "🚚" },
  { icon: Headset, title: "২৪/৭ সাপোর্ট", desc: "যেকোনো সমস্যায় আমাদের সাপোর্ট টিম সবসময় আপনার পাশে।", num: "03", color: "from-violet-500/15 to-violet-500/5", emoji: "🎧" },
  { icon: RotateCcw, title: "ইজি রিটার্ন", desc: "প্রোডাক্ট পছন্দ না হলে সহজে রিটার্ন বা এক্সচেঞ্জ।", num: "04", color: "from-orange-500/15 to-orange-500/5", emoji: "🔄" },
  { icon: Banknote, title: "ক্যাশ অন ডেলিভারি", desc: "পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন।", num: "05", color: "from-pink-500/15 to-pink-500/5", emoji: "💵" },
  { icon: MapPin, title: "সারাদেশে ডেলিভারি", desc: "ঢাকা সহ সারা বাংলাদেশে দ্রুত হোম ডেলিভারি।", num: "06", color: "from-cyan-500/15 to-cyan-500/5", emoji: "📍" },
];

const WhyChooseUs = () => (
  <section className="relative overflow-hidden bg-primary py-24 md:py-32">
    {/* Wave top */}
    <div className="absolute top-0 left-0 right-0 z-10 -translate-y-[98%]">
      <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-12 md:h-16" preserveAspectRatio="none">
        <path d="M0 60L60 53.3C120 47 240 33 360 26.7C480 20 600 20 720 26.7C840 33 960 47 1080 50C1200 53 1320 47 1380 43.3L1440 40V60H0Z" fill="hsl(var(--primary))"/>
      </svg>
    </div>

    {/* Decorative */}
    <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-accent/[0.06] blur-[150px]" />
    <div className="absolute left-0 bottom-0 h-96 w-96 rounded-full bg-primary-foreground/[0.02] blur-[120px]" />
    <div className="absolute inset-0 opacity-[0.015]" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='69' viewBox='0 0 60 69' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 17.32v34.64L30 69 0 51.96V17.32z' fill='none' stroke='%23f5a623' stroke-width='0.5'/%3E%3C/svg%3E")`,
      backgroundSize: '60px 69px',
    }} />

    <div className="container relative">
      {/* Header */}
      <div className="mb-16 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-4 flex items-center justify-center gap-2"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent" />
          <Award className="h-4 w-4 text-accent" />
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
            বিশ্বাসযোগ্যতা
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-3xl font-extrabold text-primary-foreground md:text-4xl lg:text-5xl"
        >
          কেন আমাদের কাছ থেকে কিনবেন?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mx-auto mt-4 max-w-lg text-sm text-primary-foreground/40"
        >
          বিশ্বস্ততা ও গুণগত মানের প্রতি আমাদের অবিচল প্রতিশ্রুতি।
        </motion.p>
      </div>

      {/* Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group relative overflow-hidden rounded-3xl border border-primary-foreground/[0.06] bg-primary-foreground/[0.03] p-8 transition-all duration-500 hover:border-accent/20 hover:bg-primary-foreground/[0.07] hover:shadow-[0_25px_70px_-15px_hsl(var(--accent)/0.15)]"
          >
            {/* Number watermark */}
            <span className="absolute -right-2 -top-4 font-display text-9xl font-black text-primary-foreground/[0.02] transition-colors duration-500 group-hover:text-accent/[0.07]">
              {item.num}
            </span>

            {/* Emoji watermark */}
            <span className="absolute right-6 bottom-6 text-4xl opacity-[0.04] transition-all duration-500 group-hover:opacity-[0.1] group-hover:scale-125">
              {item.emoji}
            </span>

            <div className="relative flex items-start gap-5">
              <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_35px_hsl(var(--accent)/0.2)]`}>
                <item.icon className="h-7 w-7 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg font-bold text-primary-foreground">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-primary-foreground/40">{item.desc}</p>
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
        className="mt-16 flex justify-center"
      >
        <button
          className="group flex items-center gap-3 rounded-full border border-accent/20 bg-accent/[0.08] px-10 py-5 text-sm font-bold text-accent transition-all duration-300 hover:bg-accent/15 hover:border-accent/30 hover:scale-[1.03] hover:shadow-[0_0_40px_hsl(var(--accent)/0.2)]"
          onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
        >
          শপিং শুরু করুন
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform duration-300 group-hover:translate-x-1 shadow-[0_4px_20px_hsl(var(--accent)/0.3)]">
            <ArrowRight className="h-4 w-4" />
          </span>
        </button>
      </motion.div>
    </div>

    {/* Wave bottom */}
    <div className="absolute bottom-0 left-0 right-0 translate-y-[1px]">
      <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-12 md:h-16" preserveAspectRatio="none">
        <path d="M0 0L60 6.7C120 13 240 27 360 33.3C480 40 600 40 720 33.3C840 27 960 13 1080 10C1200 7 1320 13 1380 16.7L1440 20V0H0Z" fill="hsl(var(--primary))"/>
      </svg>
    </div>
  </section>
);

export default WhyChooseUs;
