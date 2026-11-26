import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Award, Calendar, Heart, Star, Sparkles } from "lucide-react";
import CounterNumber from "@/components/counter-number";

const stats = [
  {
    id: "events",
    value: 500,
    suffix: "+",
    label: "Events Captured",
    description: "Weddings, receptions, ceremonies & corporate galas",
    icon: Calendar,
  },
  {
    id: "experience",
    value: 5,
    suffix: "+",
    label: "Years Experience",
    description: "Mastery in candid cinematography & luxury portraiture",
    icon: Award,
  },
  {
    id: "couples",
    value: 200,
    suffix: "+",
    label: "Happy Couples",
    description: "Heartwarming celebrations and unforgettable bonds",
    icon: Heart,
  },
  {
    id: "reviews",
    value: 150,
    suffix: "+",
    label: "5-Star Reviews",
    description: "Trusted by couples and corporate brands nationwide",
    icon: Star,
  },
];

export default function AnimatedStats() {
  return (
    <section className="py-16 relative overflow-hidden bg-black border-y border-[hsl(38,92%,58%)]/20">
      {/* Golden ambient glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-32 bg-[hsl(38,92%,58%)]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                className="group relative"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="glass-gold rounded-2xl p-6 sm:p-7 text-center relative overflow-hidden border border-[hsl(38,92%,58%)]/20 hover:border-[hsl(38,92%,58%)]/50 transition-all duration-500 shadow-xl group-hover:shadow-[0_10px_35px_rgba(212,175,55,0.15)] h-full flex flex-col justify-between">
                  {/* Subtle top light effect */}
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-24 h-24 bg-[hsl(38,92%,58%)]/10 rounded-full blur-xl pointer-events-none group-hover:bg-[hsl(38,92%,58%)]/20 transition-all" />

                  <div>
                    {/* Icon badge */}
                    <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-[hsl(38,92%,58%)]/10 border border-[hsl(38,92%,58%)]/30 flex items-center justify-center text-[hsl(38,92%,58%)] group-hover:scale-110 group-hover:bg-[hsl(38,92%,58%)] group-hover:text-black transition-all duration-300 shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>

                    {/* Animated Number Counter */}
                    <div className="text-4xl sm:text-5xl lg:text-5xl font-extrabold text-[hsl(38,92%,58%)] tracking-tight mb-2 drop-shadow-[0_2px_10px_rgba(212,175,55,0.3)]">
                      <CounterNumber to={stat.value} suffix={stat.suffix} />
                    </div>

                    {/* Label */}
                    <h3 className="text-base sm:text-lg font-cinzel font-semibold text-white tracking-wide mb-1.5 group-hover:text-[hsl(38,92%,58%)] transition-colors">
                      {stat.label}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-white/50 font-cormorant italic mt-2 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
