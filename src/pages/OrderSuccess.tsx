import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Home, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

const OrderSuccess = () => {
  const { orderNumber } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-16 md:py-24">
        <div className="container flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
          >
            <CheckCircle className="h-20 w-20 text-success" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 font-display text-3xl font-extrabold text-foreground md:text-4xl"
          >
            অর্ডার সফল হয়েছে! 🎉
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-3 text-lg text-muted-foreground"
          >
            আপনার অর্ডারটি সফলভাবে গৃহীত হয়েছে।
          </motion.p>

          {orderNumber && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-6 rounded-2xl border bg-card p-6"
            >
              <p className="text-sm text-muted-foreground">অর্ডার নম্বর</p>
              <p className="mt-1 font-mono text-2xl font-bold text-foreground">{orderNumber}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                আমরা শীঘ্রই আপনার সাথে যোগাযোগ করবো। ধন্যবাদ!
              </p>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex gap-4"
          >
            <Button onClick={() => navigate("/")} variant="outline" className="rounded-xl">
              <Home className="mr-2 h-4 w-4" /> হোম পেজ
            </Button>
            <Button onClick={() => navigate("/products")} className="rounded-xl">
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
