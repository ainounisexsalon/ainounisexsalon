import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WhatsAppButton = () => {
  const [showOptions, setShowOptions] = useState(false);

  const handleWhatsApp = (location: "basti" | "gorakhpur") => {
    const phone = location === "basti" ? "918318083496" : "918173874417";
    const message = encodeURIComponent("Hello AINO Salon, I want to book an appointment.");
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
    setShowOptions(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {showOptions && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute bottom-16 right-0 glass-card rounded-xl p-3 min-w-[180px] gold-border"
          >
            <p className="text-xs text-muted-foreground mb-2 px-2">Select Location</p>
            <button
              onClick={() => handleWhatsApp("basti")}
              className="w-full text-left px-3 py-2 text-sm text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
            >
              📍 Basti
            </button>
            <button
              onClick={() => handleWhatsApp("gorakhpur")}
              className="w-full text-left px-3 py-2 text-sm text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
            >
              📍 Gorakhpur
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setShowOptions(!showOptions)}
        className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        <MessageCircle size={26} className="text-[#fff]" />
      </button>
    </div>
  );
};

export default WhatsAppButton;
