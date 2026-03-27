import { Star, BadgeCheck, Quote, MessageSquareHeart } from "lucide-react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useCallback, useState } from "react";

const reviews = [
  { name: "রাফি আহমেদ", role: "সফটওয়্যার ইঞ্জিনিয়ার", text: "অসাধারণ কোয়ালিটির স্মার্টওয়াচ পেয়েছি। ডেলিভারি খুবই দ্রুত ছিল। ধন্যবাদ GadgetGram!", rating: 5, product: "Apple Watch Ultra 2", avatar: "🧑‍💻" },
  { name: "তানিয়া সুলতানা", role: "গ্রাফিক ডিজাইনার", text: "Sony ইয়ারবাড কিনেছিলাম, সাউন্ড কোয়ালিটি অসম্ভব ভালো। ১০০% অরিজিনাল প্রোডাক্ট পেয়েছি।", rating: 5, product: "Sony WF-1000XM5", avatar: "👩‍🎨" },
  { name: "মাহবুবুর রহমান", role: "উদ্যোক্তা", text: "WhatsApp এ অর্ডার করলাম, পরদিনই ডেলিভারি পেলাম। সার্ভিস এবং প্রোডাক্ট দুটোই চমৎকার!", rating: 4, product: "Samsung Galaxy Watch 6", avatar: "👨‍💼" },
  { name: "নাফিসা আক্তার", role: "শিক্ষার্থী", text: "পাওয়ার ব্যাংক কিনেছিলাম, অনেক দিন ধরে ব্যবহার করছি। দারুণ পারফরম্যান্স! আবারও কিনব।", rating: 5, product: "Anker PowerCore", avatar: "👩‍🎓" },
  { name: "শাকিল হোসেন", role: "ফ্রিল্যান্সার", text: "AirPods Pro কিনলাম, সাউন্ড কোয়ালিটি ও নয়েজ ক্যান্সেলিং অসাধারণ। পুরোপুরি সন্তুষ্ট!", rating: 5, product: "AirPods Pro 2", avatar: "🧑‍🎤" },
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
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Decorative */}
      <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-accent/[0.04] blur-[150px]" />
      <div className="absolute right-1/4 bottom-0 h-72 w-72 rounded-full bg-accent/[0.03] blur-[120px]" />

      <div className="container relative">
        {/* Header */}
        <div className="mb-14 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-4 flex items-center justify-center gap-2"
          >
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent" />
            <MessageSquareHeart className="h-4 w-4 text-accent" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
              কাস্টমার রিভিউ
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent" />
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
            className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground/70"
          >
            হাজারো সন্তুষ্ট কাস্টমারদের কিছু মতামত
          </motion.p>

          {/* Navigation */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button onClick={() => emblaApi?.scrollPrev()} className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border/30 bg-card/50 text-muted-foreground backdrop-blur-sm transition-all hover:border-accent/30 hover:text-accent hover:shadow-[0_0_25px_hsl(var(--accent)/0.15)] hover:scale-105 active:scale-95">
              ←
            </button>
            <button onClick={() => emblaApi?.scrollNext()} className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border/30 bg-card/50 text-muted-foreground backdrop-blur-sm transition-all hover:border-accent/30 hover:text-accent hover:shadow-[0_0_25px_hsl(var(--accent)/0.15)] hover:scale-105 active:scale-95">
              →
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {reviews.map((r, i) => (
              <div key={i} className="min-w-0 shrink-0 basis-full md:basis-1/2 lg:basis-1/3">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex h-full flex-col rounded-3xl border border-border/30 bg-card/80 backdrop-blur-sm p-8 transition-all duration-500 hover:border-accent/20 hover:shadow-[0_25px_70px_-15px_hsl(var(--accent)/0.1)] hover:bg-card"
                >
                  {/* Subtle gradient on hover */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/[0.03] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  
                  {/* Quote icon + stars row */}
                  <div className="relative mb-5 flex items-center justify-between">
                    <Quote className="h-10 w-10 text-accent/8 transition-colors group-hover:text-accent/15" />
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, si) => (
                        <Star key={si} className={`h-4 w-4 ${si < r.rating ? "fill-accent text-accent" : "text-border"}`} />
                      ))}
                    </div>
                  </div>

                  {/* Quote text */}
                  <p className="relative flex-1 text-sm leading-[1.9] text-muted-foreground">{r.text}</p>

                  {/* Product purchased */}
                  <div className="relative mt-5 inline-flex self-start rounded-xl bg-accent/5 px-3 py-1.5 text-[11px] font-semibold text-accent/70 border border-accent/10">
                    🛍️ {r.product}
                  </div>

                  {/* Author */}
                  <div className="relative mt-6 flex items-center gap-3 border-t border-border/20 pt-6">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 text-xl ring-2 ring-accent/10">
                      {r.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className="font-display text-sm font-bold text-card-foreground">{r.name}</p>
                        <BadgeCheck className="h-4 w-4 text-accent" />
                      </div>
                      <p className="text-xs text-muted-foreground/60">{r.role}</p>
                    </div>
                    <span className="rounded-full bg-success/10 px-3 py-1.5 text-[10px] font-bold text-success">✓ ভেরিফাইড</span>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress dots */}
        <div className="mt-10 flex justify-center gap-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                selectedIndex === i ? "w-10 bg-accent shadow-[0_0_16px_hsl(var(--accent)/0.5)]" : "w-2.5 bg-border hover:bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
