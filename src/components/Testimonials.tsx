import { Star, BadgeCheck, Quote } from "lucide-react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useCallback, useState } from "react";

const reviews = [
  { name: "রাফি আহমেদ", role: "সফটওয়্যার ইঞ্জিনিয়ার", text: "অসাধারণ কোয়ালিটির স্মার্টওয়াচ পেয়েছি। ডেলিভারি খুবই দ্রুত ছিল। ধন্যবাদ GadgetGram!", rating: 5, product: "Apple Watch Ultra 2" },
  { name: "তানিয়া সুলতানা", role: "গ্রাফিক ডিজাইনার", text: "Sony ইয়ারবাড কিনেছিলাম, সাউন্ড কোয়ালিটি অসম্ভব ভালো। ১০০% অরিজিনাল প্রোডাক্ট পেয়েছি।", rating: 5, product: "Sony WF-1000XM5" },
  { name: "মাহবুবুর রহমান", role: "উদ্যোক্তা", text: "WhatsApp এ অর্ডার করলাম, পরদিনই ডেলিভারি পেলাম। সার্ভিস এবং প্রোডাক্ট দুটোই চমৎকার!", rating: 4, product: "Samsung Galaxy Watch 6" },
  { name: "নাফিসা আক্তার", role: "শিক্ষার্থী", text: "পাওয়ার ব্যাংক কিনেছিলাম, অনেক দিন ধরে ব্যবহার করছি। দারুণ পারফরম্যান্স! আবারও কিনব।", rating: 5, product: "Anker PowerCore" },
  { name: "শাকিল হোসেন", role: "ফ্রিল্যান্সার", text: "AirPods Pro কিনলাম, সাউন্ড কোয়ালিটি ও নয়েজ ক্যান্সেলিং অসাধারণ। পুরোপুরি সন্তুষ্ট!", rating: 5, product: "AirPods Pro 2" },
];

const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", slidesToScroll: 1 });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);

    const autoplay = setInterval(() => {
      if (emblaApi.canScrollNext()) emblaApi.scrollNext();
      else emblaApi.scrollTo(0);
    }, 5000);

    return () => {
      clearInterval(autoplay);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      {/* Decorative */}
      <div className="absolute left-1/4 top-0 h-64 w-64 rounded-full bg-accent/[0.04] blur-[120px]" />
      <div className="absolute right-1/4 bottom-0 h-48 w-48 rounded-full bg-accent/[0.03] blur-[100px]" />

      <div className="container relative">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-3 flex items-center gap-2"
            >
              <div className="h-px w-8 bg-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
                কাস্টমার রিভিউ
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-3xl font-extrabold text-foreground md:text-4xl lg:text-5xl"
            >
              আমাদের কাস্টমাররা যা বলেন
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="mt-3 max-w-md text-sm text-muted-foreground"
            >
              হাজারো সন্তুষ্ট কাস্টমারদের কিছু মতামত
            </motion.p>
          </div>
          {/* Navigation dots — desktop right-aligned */}
          <div className="hidden items-center gap-3 md:flex">
            <button onClick={() => emblaApi?.scrollPrev()} className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/40 text-muted-foreground transition-all hover:border-accent/30 hover:text-accent">
              ←
            </button>
            <button onClick={() => emblaApi?.scrollNext()} className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/40 text-muted-foreground transition-all hover:border-accent/30 hover:text-accent">
              →
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {reviews.map((r, i) => (
              <div key={i} className="min-w-0 shrink-0 basis-full md:basis-1/2 lg:basis-1/3">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex h-full flex-col rounded-2xl border border-border/40 bg-card p-7 transition-all duration-500 hover:border-accent/15 hover:shadow-card-hover"
                >
                  {/* Quote icon */}
                  <Quote className="mb-3 h-8 w-8 text-accent/15 transition-colors group-hover:text-accent/25" />

                  {/* Stars */}
                  <div className="mb-4 flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star key={si} className={`h-4 w-4 ${si < r.rating ? "fill-accent text-accent" : "text-border"}`} />
                    ))}
                  </div>

                  {/* Quote text */}
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{r.text}</p>

                  {/* Product purchased */}
                  <div className="mt-4 inline-flex self-start rounded-lg bg-accent/5 px-2.5 py-1 text-[10px] font-semibold text-accent/70">
                    🛍️ {r.product}
                  </div>

                  {/* Author */}
                  <div className="mt-5 flex items-center gap-3 border-t border-border/30 pt-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-accent/25 to-accent/5 font-display text-sm font-bold text-accent ring-2 ring-accent/10">
                      {r.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className="font-display text-sm font-bold text-card-foreground">{r.name}</p>
                        <BadgeCheck className="h-3.5 w-3.5 text-accent" />
                      </div>
                      <p className="text-xs text-muted-foreground/60">{r.role}</p>
                    </div>
                    <span className="rounded-full bg-success/10 px-2.5 py-1 text-[9px] font-bold text-success">✓ ভেরিফাইড</span>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress dots */}
        <div className="mt-8 flex justify-center gap-1.5">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                selectedIndex === i ? "w-8 bg-accent shadow-[0_0_8px_hsl(var(--accent)/0.4)]" : "w-2 bg-border hover:bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
