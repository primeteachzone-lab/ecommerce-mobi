import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/data/products";
import { motion } from "framer-motion";

const FloatingWhatsApp = () => (
  <motion.a
    href={getWhatsAppLink()}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    transition={{ delay: 1, type: "spring" }}
    className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-success text-success-foreground shadow-lg transition-transform hover:scale-110"
    aria-label="WhatsApp এ যোগাযোগ করুন"
  >
    <MessageCircle className="h-7 w-7" />
  </motion.a>
);

export default FloatingWhatsApp;
