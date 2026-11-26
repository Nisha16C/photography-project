import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, Sparkles, MessageCircle } from "lucide-react";
import { Link } from "wouter";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: "faq-1",
    question: "How early should we book Click Production for our wedding?",
    answer:
      "We recommend booking at least 2 to 6 months in advance for wedding season dates (October to March). Popular muhurat dates fill up quickly as we take a limited number of bookings to guarantee personal attention and cinematic perfection.",
  },
  {
    id: "faq-2",
    question: "How soon do you deliver edited photos and the cinematic film?",
    answer:
      "We deliver social-media-ready highlight teasers and 30+ curated preview photos within 48 to 72 hours of your celebration. The complete cinematic highlight film, full color-graded high-resolution photo gallery, and Instagram reels are delivered within 3 to 4 weeks, with handcrafted luxury printed albums delivered within 5 to 6 weeks.",
  },
  {
    id: "faq-3",
    question: "Do you travel outside our city for destination shoots?",
    answer:
      "Yes, absolutely! We travel across India and internationally for destination weddings and pre-wedding shoots, including Udaipur, Jaipur, Goa, Diu, Khajuraho, and scenic locations nationwide. Travel, accommodation, and crew logistics are transparently bundled into customized destination packages.",
  },
  {
    id: "faq-4",
    question: "Do you provide raw footage and printed albums?",
    answer:
      "Yes, 100%! We provide all unedited raw video footage and original high-resolution photos on a high-speed external SSD/hard drive or secure cloud link. For albums, we design luxury, flush-mount imported leather and crystal acrylic cover photobooks with archival photographic paper that lasts generations.",
  },
  {
    id: "faq-5",
    question: "What setup do you use for Live Telecast / Streaming?",
    answer:
      "We utilize an industry-grade multi-camera broadcast rig featuring Sony FX Cinema line cameras, Blackmagic Design ATEM live switchers, multi-SIM bonded 5G cellular transmitters, and low-latency wireless video links to broadcast zero-lag 1080p60 feeds to private YouTube links, Zoom, or custom web portals.",
  },
];

export default function HomeFAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-24 relative overflow-hidden bg-black border-t border-[hsl(38,92%,58%)]/15">
      {/* Golden ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-48 bg-[hsl(38,92%,58%)]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <HelpCircle className="w-4 h-4 text-[hsl(38,92%,58%)]" />
            <p className="text-[hsl(38,92%,58%)] text-xs font-cinzel tracking-[0.35em] uppercase">
              FREQUENTLY ASKED QUESTIONS
            </p>
          </div>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 gradient-text-animated"
            style={{ fontFamily: "'Playfair Display', serif" }}
            data-testid="faq-title"
          >
            Everything You Need To Know
          </h2>
          <div className="section-divider mb-5 mt-2" />
          <p
            className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto font-cormorant italic"
            data-testid="faq-subtitle"
          >
            Got questions about booking, packages, or equipment? Here are quick answers from our studio team.
          </p>
        </motion.div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id;

            return (
              <motion.div
                key={faq.id}
                className="glass-gold rounded-2xl overflow-hidden border border-[hsl(38,92%,58%)]/20 hover:border-[hsl(38,92%,58%)]/40 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  className="w-full px-6 sm:px-8 py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-playfair font-semibold text-white group-hover:text-[hsl(38,92%,58%)] transition-colors pr-2">
                    {faq.question}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                      isOpen
                        ? "bg-[hsl(38,92%,58%)] text-black border-[hsl(38,92%,58%)] rotate-180 shadow-md"
                        : "bg-card text-muted-foreground border-border"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 transition-transform duration-300" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 sm:px-8 pb-6 pt-1 text-sm sm:text-base text-white/70 font-cormorant italic leading-relaxed border-t border-[hsl(38,92%,58%)]/10">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Still have questions CTA */}
        <motion.div
          className="mt-14 text-center p-8 rounded-3xl glass-gold border border-[hsl(38,92%,58%)]/20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-playfair font-bold text-white mb-2">
            Have a Specific Question About Your Event?
          </h3>
          <p className="text-sm text-muted-foreground font-cormorant italic mb-6">
            Our team is available on WhatsApp and phone to discuss date availability, custom pricing, and camera setups.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact">
              <span className="btn-gold px-8 py-3.5 rounded-full font-semibold text-sm cursor-pointer shadow-lg inline-flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-black" />
                Ask Us Directly
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
