import { motion } from "framer-motion";
import { SiWhatsapp } from "react-icons/si";

export default function FloatingWhatsApp() {
  const phoneDigits = "7400823680";
  const defaultText = encodeURIComponent(
    "Hi Himanshu, I checked your photography portfolio website and would like to inquire about booking availability and packages."
  );
  const whatsappUrl = `https://wa.me/91${phoneDigits}?text=${defaultText}`;

  return (
    <div className="fixed bottom-6 right-6 z-[9990] flex items-center justify-center">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Himanshu Photography on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_0_20px_rgba(37,211,102,0.6),_0_0_40px_rgba(37,211,102,0.3)] hover:shadow-[0_0_30px_rgba(37,211,102,0.9),_0_0_60px_rgba(37,211,102,0.5)] cursor-pointer group"
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Pulsing Glowing Aura Waves */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none" />
        <span className="absolute -inset-2 rounded-full bg-[#25D366]/20 blur-sm pointer-events-none group-hover:scale-125 transition-transform duration-500" />

        {/* WhatsApp Icon */}
        <SiWhatsapp className="w-7 h-7 text-white relative z-10 drop-shadow-md group-hover:rotate-12 transition-transform duration-300" />
      </motion.a>
    </div>
  );
}
