import { ShieldCheck, Truck, Headset } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  {
    icon: ShieldCheck,
    title: "১০০% অরিজিনাল",
    desc: "সকল প্রোডাক্ট সম্পূর্ণ অরিজিনাল এবং ব্র্যান্ড অথেন্টিক। নকল পণ্যের কোনো সুযোগ নেই।",
    gradient: "from-blue-500/10 to-blue-600/5",
  },
  {
    icon: Truck,
    title: "ওয়ারেন্টি সহ ডেলিভারি",
    desc: "প্রতিটি প্রোডাক্ট ওয়ারেন্টি কার্ড সহ নিরাপদে ও দ্রুত ডেলিভারি করা হয়।",
    gradient: "from-amber-500/10 to-amber-600/5",
  },
  {
    icon: Headset,
    title: "২৪/৭ সাপোর্ট",
    desc: "যেকোনো সমস্যায় আমাদের দক্ষ সাপোর্ট টিম সবসময় আপনার পাশে আছে।",
    gradient: "from-emerald-500/10 to-emerald-600/5",
  },
];

const WhyChooseUs = () => (
  <section className="relative overflow-hidden bg-primary py-20 md:py-28">
    {/* Decorative */}
    <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-accent/5 blur-[120px]" />
    <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-accent/3 blur-[100px]" />

    <div className="container relative">
      <div className="mx-auto mb-14 max-w-xl text-center">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="inline-block rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent"
        >
          বিশ্বাসযোগ্যতা
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 font-display text-3xl font-extrabold text-primary-foreground md:text-5xl"
        >
          কেন আমাদের কাছ থেকে কিনবেন?
        </motion.h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-8 backdrop-blur-sm transition-all duration-300 hover:border-accent/30 hover:bg-primary-foreground/10 md:p-10"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 transition-opacity group-hover:opacity-100`} />
            <div className="relative">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 transition-colors group-hover:bg-accent/20">
                <item.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="mb-3 font-display text-xl font-bold text-primary-foreground">{item.title}</h3>
              <p className="font-bengali text-sm leading-relaxed text-primary-foreground/60">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
