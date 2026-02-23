import { ShieldCheck, Truck, Headset } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { icon: ShieldCheck, title: "১০০% অরিজিনাল", desc: "সকল প্রোডাক্ট সম্পূর্ণ অরিজিনাল এবং ব্র্যান্ড অথেন্টিক।" },
  { icon: Truck, title: "ওয়ারেন্টি সহ ডেলিভারি", desc: "প্রতিটি প্রোডাক্ট ওয়ারেন্টি কার্ড সহ দ্রুত ডেলিভারি করা হয়।" },
  { icon: Headset, title: "২৪/৭ সাপোর্ট", desc: "যেকোনো সমস্যায় আমাদের সাপোর্ট টিম সবসময় আপনার পাশে।" },
];

const WhyChooseUs = () => (
  <section className="py-16 md:py-24">
    <div className="container">
      <h2 className="mb-2 text-center text-sm font-semibold uppercase tracking-widest text-accent">বিশ্বাসযোগ্যতা</h2>
      <p className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">কেন আমাদের কাছ থেকে কিনবেন?</p>
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="flex flex-col items-center rounded-xl border bg-card p-8 text-center shadow-sm"
          >
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
              <item.icon className="h-8 w-8 text-accent" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-card-foreground">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
