import { motion } from "framer-motion";
import { ArrowRight, Percent } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PromoBanner = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden">
      <div className="container py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-navy-light p-8 md:p-12"
        >
          {/* Decorative elements */}
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-accent/10 blur-[80px]" />
          <div className="absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-accent/[0.06] blur-[60px]" />
          <div className="absolute right-8 top-8 h-20 w-20 rounded-full border border-accent/10" />
          <div className="absolute right-16 top-16 h-8 w-8 rounded-full border border-accent/[0.06]" />

          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `linear-gradient(hsl(var(--accent)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--accent)) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }} />

          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-5">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-accent/15 border border-accent/20"
              >
                <Percent className="h-7 w-7 text-accent" />
              </motion.div>
              <div>
                <h3 className="font-display text-xl font-extrabold text-primary-foreground md:text-2xl lg:text-3xl">
                  সব প্রোডাক্টে <span className="text-accent">বিশেষ ছাড়!</span>
                </h3>
                <p className="mt-2 max-w-md text-sm text-primary-foreground/40">
                  আজই অর্ডার করুন এবং এক্সক্লুসিভ ডিসকাউন্ট উপভোগ করুন। সীমিত সময়ের অফার!
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate("/products")}
              className="group flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-bold text-accent-foreground shadow-gold transition-all duration-300 hover:shadow-gold-lg hover:scale-[1.03]"
            >
              এখনই শপিং করুন
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PromoBanner;
