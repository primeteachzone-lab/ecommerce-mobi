import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { formatPrice, getWhatsAppLink } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Trash2, ArrowLeft, MessageCircle, Banknote, CreditCard, Smartphone } from "lucide-react";
import { toast } from "sonner";

const divisions = [
  "ঢাকা", "চট্টগ্রাম", "রাজশাহী", "খুলনা", "বরিশাল", "সিলেট", "রংপুর", "ময়মনসিংহ",
];

type PaymentMethod = "cod" | "bkash" | "nagad";

const Checkout = () => {
  const { items, subtotal, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", phone: "", email: "", division: "", district: "", thana: "", address: "",
  });
  const [payment, setPayment] = useState<PaymentMethod>("cod");

  const deliveryCharge = subtotal >= 5000 ? 0 : 120;
  const total = subtotal + deliveryCharge;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address || !form.division) {
      toast.error("সকল প্রয়োজনীয় তথ্য পূরণ করুন");
      return;
    }

    const orderItems = items.map((i) => `${i.product.name} x${i.quantity} = ${formatPrice(i.product.price * i.quantity)}`).join("\n");
    const paymentLabel = payment === "cod" ? "ক্যাশ অন ডেলিভারি" : payment === "bkash" ? "bKash" : "Nagad";
    const message = `🛒 নতুন অর্ডার - GadgetGram\n\n👤 নাম: ${form.name}\n📞 ফোন: ${form.phone}\n📧 ইমেইল: ${form.email || "N/A"}\n📍 ঠিকানা: ${form.address}, ${form.thana}, ${form.district}, ${form.division}\n\n📦 প্রোডাক্ট:\n${orderItems}\n\n💰 সাবটোটাল: ${formatPrice(subtotal)}\n🚚 ডেলিভারি: ${deliveryCharge === 0 ? "ফ্রি" : formatPrice(deliveryCharge)}\n💵 মোট: ${formatPrice(total)}\n\n💳 পেমেন্ট: ${paymentLabel}`;

    const link = `https://wa.me/8801XXXXXXXXX?text=${encodeURIComponent(message)}`;
    window.open(link, "_blank");
    clearCart();
    toast.success("অর্ডার সফলভাবে সম্পন্ন হয়েছে!");
    navigate("/");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container flex min-h-[50vh] flex-col items-center justify-center gap-4 py-20">
          <p className="font-bengali text-xl text-muted-foreground">আপনার কার্ট খালি</p>
          <Button onClick={() => navigate("/")} variant="outline" className="rounded-xl">
            <ArrowLeft className="mr-2 h-4 w-4" /> শপিংয়ে ফিরে যান
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-8 md:py-12">
        <div className="container">
          <button onClick={() => navigate(-1)} className="mb-6 flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> পিছনে যান
          </button>

          <h1 className="mb-8 font-display text-3xl font-extrabold text-foreground md:text-4xl">চেকআউট</h1>

          <form onSubmit={handleSubmit}>
            <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
              {/* Left: Form */}
              <div className="space-y-8 lg:col-span-3">
                {/* Personal Info */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 rounded-2xl border bg-card p-6">
                  <h2 className="font-display text-lg font-bold text-card-foreground">ব্যক্তিগত তথ্য</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-muted-foreground">নাম *</label>
                      <Input name="name" value={form.name} onChange={handleChange} placeholder="আপনার নাম" className="rounded-xl" required />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-muted-foreground">ফোন নাম্বার *</label>
                      <Input name="phone" value={form.phone} onChange={handleChange} placeholder="01XXXXXXXXX" className="rounded-xl" required />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-sm font-medium text-muted-foreground">ইমেইল</label>
                      <Input name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@example.com" className="rounded-xl" />
                    </div>
                  </div>
                </motion.div>

                {/* Address */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-4 rounded-2xl border bg-card p-6">
                  <h2 className="font-display text-lg font-bold text-card-foreground">ডেলিভারি ঠিকানা</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-muted-foreground">বিভাগ *</label>
                      <select name="division" value={form.division} onChange={handleChange} className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm" required>
                        <option value="">বিভাগ নির্বাচন করুন</option>
                        {divisions.map((d) => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-muted-foreground">জেলা</label>
                      <Input name="district" value={form.district} onChange={handleChange} placeholder="জেলা" className="rounded-xl" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-muted-foreground">থানা/উপজেলা</label>
                      <Input name="thana" value={form.thana} onChange={handleChange} placeholder="থানা" className="rounded-xl" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-sm font-medium text-muted-foreground">বিস্তারিত ঠিকানা *</label>
                      <textarea
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        placeholder="বাড়ি নং, রোড, এলাকা..."
                        className="flex min-h-[80px] w-full rounded-xl border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        required
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Payment */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-4 rounded-2xl border bg-card p-6">
                  <h2 className="font-display text-lg font-bold text-card-foreground">পেমেন্ট মেথড</h2>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {([
                      { id: "cod" as const, label: "ক্যাশ অন ডেলিভারি", icon: Banknote },
                      { id: "bkash" as const, label: "bKash", icon: Smartphone },
                      { id: "nagad" as const, label: "Nagad", icon: CreditCard },
                    ]).map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPayment(id)}
                        className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-sm font-medium transition-all ${
                          payment === id
                            ? "border-accent bg-accent/5 text-foreground"
                            : "border-border text-muted-foreground hover:border-accent/50"
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                        {label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Right: Summary */}
              <div className="lg:col-span-2">
                <div className="lg:sticky lg:top-24">
                  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="space-y-4 rounded-2xl border bg-card p-6">
                    <h2 className="font-display text-lg font-bold text-card-foreground">অর্ডার সামারি</h2>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item.product.id} className="flex items-center gap-3">
                          <img src={item.product.images[0]} alt={item.product.name} className="h-14 w-14 rounded-lg object-cover" />
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-card-foreground line-clamp-1">{item.product.name}</p>
                            <p className="text-xs text-muted-foreground">{item.quantity}x {formatPrice(item.product.price)}</p>
                          </div>
                          <p className="font-display text-sm font-bold text-foreground">{formatPrice(item.product.price * item.quantity)}</p>
                          <button type="button" onClick={() => removeFromCart(item.product.id)} className="text-destructive hover:text-destructive/80">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-2 border-t pt-4">
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>সাবটোটাল</span>
                        <span className="font-semibold text-foreground">{formatPrice(subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>ডেলিভারি চার্জ</span>
                        <span className={`font-semibold ${deliveryCharge === 0 ? "text-success" : "text-foreground"}`}>
                          {deliveryCharge === 0 ? "ফ্রি" : formatPrice(deliveryCharge)}
                        </span>
                      </div>
                      {deliveryCharge > 0 && (
                        <p className="text-xs text-muted-foreground">৳৫,০০০+ অর্ডারে ফ্রি ডেলিভারি</p>
                      )}
                      <div className="flex justify-between border-t pt-3">
                        <span className="font-bengali text-base font-bold text-foreground">মোট</span>
                        <span className="font-display text-2xl font-extrabold text-foreground">{formatPrice(total)}</span>
                      </div>
                    </div>
                    <Button type="submit" size="lg" className="w-full rounded-xl bg-success py-6 text-base font-bold text-success-foreground shadow-lg hover:bg-success/90">
                      <MessageCircle className="mr-2 h-5 w-5" /> অর্ডার কনফার্ম করুন
                    </Button>
                  </motion.div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
