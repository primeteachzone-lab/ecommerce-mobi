import { motion } from "framer-motion";
import { ArrowRight, Percent, Zap, Gift } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PromoBanner = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden py-6 md:py-10">
      <div className="container">
        {/* Main banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-primary to-navy-light"
        >
          {/* Decorative elements */}
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/10 blur-[100px]" />
          <div className="absolute -left-12 -bottom-12 h-48 w-48 rounded-full bg-accent/[0.06] blur-[80px]" />
          <div className="absolute right-[10%] top-[10%] h-24 w-24 rounded-full border border-accent/10" />
          <div className="absolute right-[15%] top-[20%] h-10 w-10 rounded-full border border-accent/[0.06]" />
          
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `linear-gradient(hsl(var(--accent)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--accent)) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }} />

          {/* Content */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-14">
            {/* Left - text */}
            <div className="flex flex-col justify-center">
              <div className="mb-4 inline-flex self-start items-center gap-2 rounded-full bg-accent/10 border border-accent/15 px-4 py-1.5">
                <Zap className="h-3 w-3 text-accent" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-accent">লিমিটেড অফার</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-primary-foreground md:text-3xl lg:text-4xl leading-tight">
                সব প্রোডাক্টে{" "}
                <span className="bg-gradient-to-r from-accent via-amber-300 to-accent bg-clip-text text-transparent">
                  বিশেষ ছাড়!
                </span>
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-primary-foreground/40">
                আজই অর্ডার করুন এবং এক্সক্লুসিভ ডিসকাউন্ট উপভোগ করুন। সীমিত সময়ের অফার!
              </p>

              <button
                onClick={() => navigate("/products")}
                className="group mt-8 inline-flex self-start items-center gap-3 rounded-full bg-accent px-10 py-5 text-sm font-bold text-accent-foreground shadow-gold transition-all duration-300 hover:shadow-gold-lg hover:scale-[1.03]"
              >
                এখনই শপিং করুন
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Right - feature cards */}
            <div className="flex flex-col justify-center gap-4">
              {[
                { icon: Percent, title: "৫০% পর্যন্ত ছাড়", desc: "সিলেক্টেড প্রোডাক্টে বিশাল ডিসকাউন্ট", color: "from-accent/20 to-accent/5" },
                { icon: Gift, title: "ফ্রি গিফট", desc: "৫,০০০৳+ অর্ডারে আকর্ষণীয় গিফট", color: "from-emerald-500/20 to-emerald-500/5" },
                { icon: Zap, title: "এক্সপ্রেস ডেলিভারি", desc: "ঢাকায় ২৪ ঘণ্টার মধ্যে ডেলিভারি", color: "from-blue-500/20 to-blue-500/5" },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-4 rounded-2xl bg-primary-foreground/[0.04] border border-primary-foreground/[0.06] p-5 backdrop-blur-sm transition-all duration-300 hover:bg-primary-foreground/[0.07] hover:border-accent/15"
                >
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.color}`}>
                    <item.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-primary-foreground">{item.title}</h4>
                    <p className="mt-0.5 text-xs text-primary-foreground/35">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PromoBanner;
