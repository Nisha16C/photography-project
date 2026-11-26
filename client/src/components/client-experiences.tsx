import { motion } from "framer-motion";
import { Star, CheckCircle2, Quote, Sparkles } from "lucide-react";

const testimonials = [
  {
    id: 1,
    rating: 5,
    quote:
      "Vansh and Ketan gave us the greatest gift of our wedding. The cinematic teaser looked like a genuine Bollywood film trailer! Every tear and laugh was captured flawlessly.",
    name: "Pooja & Harsh Patel",
    category: "Wedding & Cinematic Film",
    location: "Ahmedabad",
    verified: true,
  },
  {
    id: 2,
    rating: 5,
    quote:
      "Their 4-camera live telecast for our mega corporate conference had zero lag. Our remote attendees in 14 countries commented on the broadcast quality. Absolutely dependable team!",
    name: "Rajiv Mehta",
    category: "Corporate Summit Live Stream",
    location: "Gujarat",
    verified: true,
  },
  {
    id: 3,
    rating: 5,
    quote:
      "We were camera-shy during our pre-wedding shoot, but Vansh made us feel so comfortable. The golden hour lighting and drone angles were breathtaking. Highly recommend Click Production!",
    name: "Dhara & Kevin Goswami",
    category: "Pre-Wedding & Reels",
    location: "Diu",
    verified: true,
  },
];

export default function ClientExperiences() {
  return (
    <section className="py-24 relative overflow-hidden bg-background border-t border-[hsl(38,92%,58%)]/15">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[hsl(38,92%,58%)]/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-[hsl(38,92%,58%)]" />
            <p className="text-[hsl(38,92%,58%)] text-xs font-cinzel tracking-[0.35em] uppercase">
              CLIENT EXPERIENCES
            </p>
          </div>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 gradient-text-animated"
            style={{ fontFamily: "'Playfair Display', serif" }}
            data-testid="client-experiences-title"
          >
            Loved By 150+ Couples & Brands
          </h2>
          <div className="section-divider mb-5 mt-2" />
          <p
            className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-cormorant italic"
            data-testid="client-experiences-subtitle"
          >
            Real feedback from clients who trusted Click Production with their once-in-a-lifetime celebrations.
          </p>
        </motion.div>

        {/* 3 Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <div className="glass-gold rounded-3xl p-8 sm:p-9 h-full flex flex-col justify-between relative overflow-hidden border border-[hsl(38,92%,58%)]/20 hover:border-[hsl(38,92%,58%)]/50 transition-all duration-500 shadow-xl group-hover:shadow-[0_15px_45px_rgba(0,0,0,0.85)] bg-card">
                {/* Decorative Quote Icon Background */}
                <Quote className="absolute -bottom-4 -right-4 w-28 h-28 text-[hsl(38,92%,58%)]/5 pointer-events-none group-hover:text-[hsl(38,92%,58%)]/10 transition-colors" />

                <div>
                  {/* Star Rating */}
                  <div className="flex items-center gap-1.5 mb-6">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-[hsl(38,92%,58%)] text-[hsl(38,92%,58%)] drop-shadow-[0_0_6px_rgba(212,175,55,0.6)]"
                      />
                    ))}
                  </div>

                  {/* Review Text */}
                  <blockquote className="text-foreground/90 text-base sm:text-lg leading-relaxed font-cormorant italic mb-8 relative z-10">
                    "{item.quote}"
                  </blockquote>
                </div>

                {/* Author Info & Verified Badge */}
                <div className="pt-6 border-t border-[hsl(38,92%,58%)]/20 relative z-10">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3 className="text-lg font-playfair font-bold text-white group-hover:text-[hsl(38,92%,58%)] transition-colors">
                      {item.name}
                    </h3>
                    {item.verified && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-[hsl(38,92%,58%)]/15 text-[hsl(38,92%,58%)] border border-[hsl(38,92%,58%)]/30 shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        VERIFIED CLIENT
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground font-cinzel tracking-wide">
                    {item.category} • {item.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
