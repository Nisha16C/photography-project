import { motion } from "framer-motion";
import { SiWhatsapp } from "react-icons/si";
import { PHOTOGRAPHER_INFO } from "@/lib/constants";

export default function FloatingWhatsApp() {
  const phoneDigits = "7400823680";
  const defaultText = encodeURIComponent(
    "Hi Himanshu, I checked your photography portfolio website and would like to inquire about booking availability and packages."
  );
  const whatsappUrl = `https://wa.me/91${phoneDigits}?text=${defaultText}`;

  return (
    <div className="fixed bottom-6 right-6 z-[9990] flex items-center">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Himanshu Photography on WhatsApp: 7400823680"
        className="flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-card/95 border border-[#25D366]/50 hover:border-[#25D366] text-foreground shadow-[0_8px_25px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all cursor-pointer group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
      >
        {/* WhatsApp Green Icon Badge */}
        <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#25D366] text-white shrink-0 shadow-md">
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping pointer-events-none" />
          <SiWhatsapp className="w-4 h-4 text-white relative z-10" />
        </div>

        {/* Text with phone number */}
        <div className="flex flex-col text-left">
          <span className="text-[10px] text-muted-foreground uppercase font-cinzel tracking-wider leading-none">
            WhatsApp
          </span>
          <span className="text-xs font-semibold text-foreground tracking-wide font-mono mt-0.5 group-hover:text-[#25D366] transition-colors">
            {phoneDigits}
          </span>
        </div>
      </motion.a>
    </div>
  );
}
