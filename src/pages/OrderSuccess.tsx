import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trackPurchase } from "@/lib/fbpixel";
import { Button } from "@/components/ui/button";
import { CheckCircle, Home, ShoppingBag, MapPin, Phone, User, CreditCard, Truck, Package, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { formatPrice } from "@/data/products";

interface OrderItem {
  name: string;
  image: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface OrderState {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  shippingAddress: {
    division: string;
    district: string;
    thana: string;
    address: string;
  };
  paymentMethod: string;
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  total: number;
}

const OrderSuccess = () => {
  const { orderNumber } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state as OrderState | null;

  const purchaseTracked = useRef(false);
  useEffect(() => {
    if (order && !purchaseTracked.current) {
      purchaseTracked.current = true;
      trackPurchase(
        order.orderNumber,
        order.items.map((i) => ({ id: i.name })),
        order.total
      );
    }
  }, [order]);

  // Estimate delivery: 3-5 days for Dhaka, 5-7 days outside
  const isDhaka = order?.shippingAddress?.division === "ঢাকা";
  const deliveryEstimate = isDhaka ? "৩-৫ কার্যদিবস" : "৫-৭ কার্যদিবস";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-10 md:py-16">
        <div className="container max-w-3xl">
          {/* Success Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.6 }}
              className="flex h-24 w-24 items-center justify-center rounded-full bg-success/10"
            >
              <CheckCircle className="h-14 w-14 text-success" />
            </motion.div>

            <h1 className="mt-5 font-display text-3xl font-extrabold text-foreground md:text-4xl">
              অর্ডার সফল হয়েছে! 🎉
            </h1>
            <p className="mt-2 text-muted-foreground">
              আপনার অর্ডারটি সফলভাবে গৃহীত হয়েছে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করবো।
            </p>
          </motion.div>

          {/* Order Number Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 rounded-2xl border-2 border-success/30 bg-success/5 p-5 text-center"
          >
            <p className="text-sm font-medium text-muted-foreground">অর্ডার নম্বর</p>
            <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-foreground">
              {orderNumber}
            </p>
          </motion.div>

          {order ? (
            <div className="mt-8 space-y-6">
              {/* Delivery Estimate */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-4 rounded-2xl border bg-card p-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                  <Truck className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-card-foreground">আনুমানিক ডেলিভারি সময়</p>
                  <p className="text-sm text-muted-foreground">
                    {deliveryEstimate} ({isDhaka ? "ঢাকার ভিতরে" : "ঢাকার বাইরে"})
                  </p>
                </div>
                <div className="ml-auto">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                </div>
              </motion.div>

              {/* Order Items */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="rounded-2xl border bg-card p-5"
              >
                <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold text-card-foreground">
                  <Package className="h-5 w-5 text-accent" /> অর্ডারকৃত প্রোডাক্ট
                </h2>
                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 rounded-xl bg-muted/30 p-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-14 w-14 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-card-foreground line-clamp-1">{item.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.quantity}x {formatPrice(item.unitPrice)}
                        </p>
                      </div>
                      <p className="font-display text-sm font-bold text-foreground whitespace-nowrap">
                        {formatPrice(item.totalPrice)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="mt-4 space-y-2 border-t pt-4">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>সাবটোটাল</span>
                    <span className="font-semibold text-foreground">{formatPrice(order.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>ডেলিভারি চার্জ</span>
                    <span className={`font-semibold ${order.deliveryCharge === 0 ? "text-success" : "text-foreground"}`}>
                      {order.deliveryCharge === 0 ? "ফ্রি" : formatPrice(order.deliveryCharge)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t pt-3">
                    <span className="text-base font-bold text-foreground">মোট</span>
                    <span className="font-display text-2xl font-extrabold text-foreground">
                      {formatPrice(order.total)}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Customer & Delivery Info Grid */}
              <div className="grid gap-6 sm:grid-cols-2">
                {/* Customer Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="rounded-2xl border bg-card p-5"
                >
                  <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-card-foreground">
                    <User className="h-5 w-5 text-accent" /> কাস্টমার তথ্য
                  </h2>
                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-start gap-2">
                      <User className="mt-0.5 h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="text-foreground">{order.customerName}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Phone className="mt-0.5 h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="text-foreground">{order.customerPhone}</span>
                    </div>
                    {order.customerEmail && (
                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 text-muted-foreground shrink-0">✉️</span>
                        <span className="text-foreground">{order.customerEmail}</span>
                      </div>
                    )}
                    <div className="flex items-start gap-2">
                      <CreditCard className="mt-0.5 h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="text-foreground">{order.paymentMethod}</span>
                    </div>
                  </div>
                </motion.div>

                {/* Delivery Address */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                  className="rounded-2xl border bg-card p-5"
                >
                  <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-card-foreground">
                    <MapPin className="h-5 w-5 text-accent" /> ডেলিভারি ঠিকানা
                  </h2>
                  <div className="space-y-1.5 text-sm text-foreground">
                    <p>{order.shippingAddress.address}</p>
                    {order.shippingAddress.thana && <p>{order.shippingAddress.thana}</p>}
                    {order.shippingAddress.district && <p>{order.shippingAddress.district}</p>}
                    <p className="font-medium">{order.shippingAddress.division}</p>
                  </div>
                </motion.div>
              </div>
            </div>
          ) : (
            /* Fallback when no state (direct URL access) */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 rounded-2xl border bg-card p-6 text-center"
            >
              <p className="text-muted-foreground">
                আমরা শীঘ্রই আপনার সাথে যোগাযোগ করবো। ধন্যবাদ!
              </p>
            </motion.div>
          )}

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Button onClick={() => navigate("/")} variant="outline" size="lg" className="w-full rounded-xl sm:w-auto">
              <Home className="mr-2 h-4 w-4" /> হোম পেজ
            </Button>
            <Button onClick={() => navigate("/products")} size="lg" className="w-full rounded-xl sm:w-auto">
              <ShoppingBag className="mr-2 h-4 w-4" /> আরও শপিং করুন
            </Button>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OrderSuccess;
