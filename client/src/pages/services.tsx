import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Check, Sparkles, Camera, Film, Award, Clock, Users, ArrowRight, ShieldCheck, 
  HelpCircle, Calendar, Zap, HardDrive, Phone, MessageSquare 
} from "lucide-react";
import { Link } from "wouter";
import { PHOTOGRAPHER_INFO } from "@/lib/constants";

interface ServicePlan {
  id: string;
  category: "Weddings" | "Pre-Wedding" | "Ceremonies" | "Events";
  title: string;
  subtitle: string;
  price: string;
  priceNote: string;
  badge?: string;
  isPopular?: boolean;
  crew: string;
  duration: string;
  features: string[];
}

const servicePlans: ServicePlan[] = [
  // ── Weddings ─────────────────────────────────────
  {
    id: "wedding-classic",
    category: "Weddings",
    title: "Classic Wedding Package",
    subtitle: "Ideal for intimate & traditional family wedding celebrations",
    price: "₹75,000",
    priceNote: "Starting for 2-day coverage",
    crew: "3 Crew Members (2 Photographers + 1 Videographer)",
    duration: "2 Days (Haldi, Mehndi & Main Wedding)",
    features: [
      "1 Candid Photographer + 1 Traditional Photographer",
      "1 Full HD Traditional Videographer",
      "250+ Master Color-Graded High-Res Photos",
      "3-5 Min Cinematic Teaser + Full Wedding Video",
      "1 Handcrafted Luxury Photobook (35 Sheets / 70 Pages)",
      "High-Speed Online Gallery & Deliverables on USB Drive",
      "Zero Hidden Charges & Transparent Milestones"
    ]
  },
  {
    id: "wedding-royal",
    category: "Weddings",
    title: "Royal Heritage Wedding",
    subtitle: "Our most requested cinema & candid coverage for grand weddings",
    price: "₹1,50,000",
    priceNote: "Comprehensive 3-day royal package",
    badge: "Most Popular",
    isPopular: true,
    crew: "5 Elite Crew Members (2 Photographers + 2 Cinematographers + 1 Drone Pilot)",
    duration: "3 Days (Sangeet, Haldi, Varmala, Wedding & Reception)",
    features: [
      "2 Candid Master Photographers + 1 Traditional Photographer",
      "2 Cinematic Cinematographers with Sony FX Cinema line",
      "4K Drone Aerial Cinematography included",
      "4K Cinematic Wedding Film (30-45 Min) + Social Media Reels",
      "2 Luxury Flush-Mount Imported Leather / Acrylic Albums",
      "Quick Preview Photos delivered within 72 Hours",
      "Full Unedited Raw 4K Video Footage on 1TB High-Speed SSD",
      "Complimentary Bride & Groom Portrait Mini-Session"
    ]
  },
  {
    id: "wedding-grand",
    category: "Weddings",
    title: "Grand Imperial Destination",
    subtitle: "Ultimate luxury bespoke production for destination & palace weddings",
    price: "₹2,50,000",
    priceNote: "Full destination production across India",
    badge: "Luxury Bespoke",
    crew: "7 Members (Directorial Crew + Drone + Live Broadcast Team)",
    duration: "Complete Multi-Day Destination Festivities",
    features: [
      "Dedicated Creative Director + Full Elite Cinema Team",
      "Same-Day Edit (SDE) Teaser for Reception Screening",
      "Multi-Camera 1080p60 Live Telecast / Streaming Rig",
      "Unlimited Color-Graded Photos & High-Res Retouching",
      "3 Luxury Photobooks + 2 Pocket Parent Albums",
      "Complimentary Full 1-Day Pre-Wedding Cinema Shoot",
      "Complete Raw Data Archive on 2TB Rugged Hard Drive",
      "Travel & On-Site Logistics Assistance Nationwide"
    ]
  },

  // ── Pre-Wedding ──────────────────────────────────
  {
    id: "prewed-silver",
    category: "Pre-Wedding",
    title: "Silver Story Pre-Wedding",
    subtitle: "Sweet, romantic, scenic storytelling at a picturesque location",
    price: "₹25,000",
    priceNote: "Single-day scenic shoot",
    crew: "2 Members (1 Master Photographer + 1 Cinematographer)",
    duration: "1 Day (Up to 6 Hours)",
    features: [
      "2 Outfit & Styling Changes",
      "30 Signature Color-Graded High-Res Portraits",
      "1-Minute Romantic Instagram Reel with Licensed Music",
      "Scenic Location Guidance across Madhya Pradesh",
      "Delivery within 10 Days via Secure Cloud Link"
    ]
  },
  {
    id: "prewed-royal",
    category: "Pre-Wedding",
    title: "Royal Cinema Pre-Wedding",
    subtitle: "Bollywood-scale storytelling with drone views & multiple destinations",
    price: "₹45,000",
    priceNote: "Multi-location cinematic story",
    badge: "Trending",
    isPopular: true,
    crew: "3 Members (Lead Photographer + Cinematographer + Drone Pilot)",
    duration: "2 Days (Heritage / Resort / Scenic Locations)",
    features: [
      "Up to 4 Outfits & Creative Concept Direction",
      "60 Master Retouched Fine-Art Portraits",
      "3-4 Minute Cinematic Love Story Film with Voiceovers",
      "4K Aerial Drone Perspectives & Sunset Lighting",
      "1 Mini Keepsake Hardcover Photo Album",
      "Complete Raw JPEGs delivered on Google Drive"
    ]
  },

  // ── Ceremonies ───────────────────────────────────
  {
    id: "ceremony-engagement",
    category: "Ceremonies",
    title: "Engagement & Ring Ceremony",
    subtitle: "Special coverage celebrating the auspicious beginning of your union",
    price: "₹30,000",
    priceNote: "Full ceremony coverage",
    crew: "2 Members (1 Candid Photographer + 1 Cinematographer)",
    duration: "1 Event (4 to 6 Hours)",
    features: [
      "Stage Moments, Ring Exchange & Family Candid Portraits",
      "100+ Master Color-Graded Photos",
      "2-3 Min Cinematic Highlight Film",
      "All Unedited Photos on Cloud Drive",
      "Quick 5-Day Delivery"
    ]
  },
  {
    id: "ceremony-haldi",
    category: "Ceremonies",
    title: "Haldi & Mehndi Celebration",
    subtitle: "Vibrant yellow tones, floral decor, candid smiles and joyous rhythm",
    price: "₹25,000",
    priceNote: "Haldi or Mehndi celebration",
    crew: "2 Members (Candid Portrait + Video)",
    duration: "Single Day Celebration (Up to 5 Hours)",
    features: [
      "Candid shots of bride/groom, friends & ritual moments",
      "Floral setup & detailed jewelry/mehndi focus shots",
      "80+ Retouched High-Definition Photos",
      "Fast-paced viral Instagram Reel",
      "Delivery in 5-7 Days"
    ]
  },

  // ── Events & Milestones ─────────────────────────
  {
    id: "event-maternity",
    category: "Events",
    title: "Maternity & Baby Milestone",
    subtitle: "Gentle, timeless portraits celebrating new life & motherhood",
    price: "₹18,000",
    priceNote: "Studio or outdoor session",
    crew: "1 Lead Fine-Art Photographer + Lighting Assistant",
    duration: "2 to 3 Hours Session",
    features: [
      "Comfortable indoor studio or sunset outdoor setting",
      "2-3 Gown / Outfit setups with creative props",
      "20 Magazine-grade Skin Retouched Portraits",
      "1-Minute Emotional Milestone Video Reel",
      "Online Private Gallery Access"
    ]
  },
  {
    id: "event-corporate",
    category: "Events",
    title: "Corporate Summit & Live Telecast",
    subtitle: "High-definition multi-camera live broadcast & event documentation",
    price: "₹35,000",
    priceNote: "Per day conference rate",
    crew: "3 Broadcast Technicians & Photographers",
    duration: "Full Day (Up to 8 Hours)",
    features: [
      "Multi-Camera Live Switching (Blackmagic ATEM Rig)",
      "Zero-Lag 1080p60 Live Streaming to YouTube/Zoom/Private Portal",
      "Full Stage Keynotes & VIP Dignitary Candid Portraits",
      "High-Speed Bonded 5G Cellular Internet Rig",
      "Same-Evening Press & PR Photo Delivery"
    ]
  }
];

const categories = ["All Packages", "Weddings", "Pre-Wedding", "Ceremonies", "Events"];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("All Packages");

  const filteredPlans = activeCategory === "All Packages"
    ? servicePlans
    : servicePlans.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-16 bg-background min-h-screen">
      {/* ── Hero Section ───────────────────────────── */}
      <section className="pt-14 pb-16 relative overflow-hidden">
        {/* Ambient gold glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-48 bg-[hsl(38,92%,58%)]/5 blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-[hsl(38,92%,58%)]" />
              <p className="text-[hsl(38,92%,58%)] text-xs font-cinzel tracking-[0.35em] uppercase">
                Investment & Packages
              </p>
            </div>
            <h1 
              className="text-5xl sm:text-6xl font-bold mb-4 gradient-text-animated"
              style={{ fontFamily: "'Playfair Display', serif" }}
              data-testid="services-title"
            >
              Services & Plans
            </h1>
            <div className="section-divider mb-5" />
            <p 
              className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-cormorant italic"
              data-testid="services-subtitle"
            >
              Transparent pricing with no hidden charges. Every package is crafted with top-tier cinema equipment, artistic color grading, and dedicated creative attention.
            </p>
          </motion.div>

          {/* ── Category Filter Pills ────────────────────────── */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-14">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer ${
                  activeCategory === category
                    ? "bg-[hsl(38,92%,58%)] text-black shadow-[0_0_18px_rgba(212,175,55,0.4)] scale-105"
                    : "bg-card/80 text-muted-foreground hover:text-white hover:bg-card border border-border"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* ── Plans Grid ───────────────────────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredPlans.map((plan, index) => {
                const whatsappMsg = encodeURIComponent(
                  `Hi Himanshu, I am interested in booking the "${plan.title}" (${plan.price}) from your portfolio website. Please let me know date availability!`
                );
                const whatsappUrl = `https://wa.me/917400823680?text=${whatsappMsg}`;

                return (
                  <motion.div
                    key={plan.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.45, delay: (index % 3) * 0.1 }}
                    className={`relative rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-500 ${
                      plan.isPopular
                        ? "glass-gold border-2 border-[hsl(38,92%,58%)] shadow-[0_15px_50px_rgba(212,175,55,0.2)] scale-[1.02]"
                        : "glass-gold border border-[hsl(38,92%,58%)]/20 hover:border-[hsl(38,92%,58%)]/50 shadow-xl"
                    } bg-card p-7 sm:p-8`}
                  >
                    {/* Top Badge */}
                    {plan.badge && (
                      <div className="absolute top-4 right-4 z-10">
                        <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase bg-[hsl(38,92%,58%)] text-black shadow-md flex items-center gap-1">
                          <Zap className="w-3 h-3 fill-black" />
                          {plan.badge}
                        </span>
                      </div>
                    )}

                    <div>
                      {/* Category & Title */}
                      <span className="text-[10px] font-cinzel uppercase tracking-[0.25em] text-[hsl(38,92%,58%)] block mb-1">
                        {plan.category}
                      </span>
                      <h3 className="text-2xl font-playfair font-bold text-foreground mb-2">
                        {plan.title}
                      </h3>
                      <p className="text-xs text-muted-foreground font-cormorant italic leading-relaxed mb-6">
                        {plan.subtitle}
                      </p>

                      {/* Pricing Tag with Money */}
                      <div className="p-4 rounded-2xl bg-black/40 border border-border/60 mb-6">
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl sm:text-4xl font-extrabold text-[hsl(38,92%,58%)] font-playfair tracking-tight">
                            {plan.price}
                          </span>
                          <span className="text-xs text-muted-foreground font-medium">
                            INR (₹)
                          </span>
                        </div>
                        <p className="text-[11px] text-white/50 mt-1 font-mono">
                          {plan.priceNote}
                        </p>
                      </div>

                      {/* Crew & Duration meta */}
                      <div className="space-y-2 mb-6 pb-6 border-b border-border/50 text-xs text-white/80">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-[hsl(38,92%,58%)] shrink-0" />
                          <span>{plan.crew}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[hsl(38,92%,58%)] shrink-0" />
                          <span>{plan.duration}</span>
                        </div>
                      </div>

                      {/* Feature List */}
                      <div className="mb-8">
                        <p className="text-xs font-cinzel uppercase tracking-wider text-white/80 mb-3">
                          What's Included:
                        </p>
                        <ul className="space-y-2.5">
                          {plan.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/80 leading-relaxed">
                              <Check className="w-4 h-4 text-[hsl(38,92%,58%)] shrink-0 mt-0.5" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Bottom Action Buttons */}
                    <div className="pt-4 space-y-2.5">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full btn-gold py-3.5 px-6 rounded-full font-semibold text-xs uppercase tracking-wider text-black flex items-center justify-center gap-2 shadow-lg cursor-pointer hover:scale-103 transition-transform"
                      >
                        <MessageSquare className="w-4 h-4 text-black" />
                        <span>Book On WhatsApp</span>
                      </a>

                      <Link href={`/contact?service=${encodeURIComponent(plan.title)}`}>
                        <span className="w-full py-2.5 px-6 rounded-full font-semibold text-xs tracking-wider text-white/70 hover:text-white border border-border hover:border-[hsl(38,92%,58%)]/50 flex items-center justify-center gap-1.5 transition-colors cursor-pointer block text-center">
                          <span>Get Detailed Quote</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* ── Value Guarantees Section ─────────────────────── */}
          <div className="mt-24 pt-16 border-t border-[hsl(38,92%,58%)]/15">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl font-playfair font-bold text-foreground mb-3">
                Included in Every Package
              </h2>
              <p className="text-muted-foreground text-sm font-cormorant italic">
                Our hallmark of excellence ensures a stress-free, professional experience from your initial inquiry to final photo album delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="glass-gold p-6 rounded-2xl border border-border text-center">
                <div className="w-12 h-12 rounded-xl bg-[hsl(38,92%,58%)]/10 text-[hsl(38,92%,58%)] flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-6 h-6" />
                </div>
                <h3 className="font-playfair font-bold text-base text-white mb-1">Cinema 4K Gear</h3>
                <p className="text-xs text-muted-foreground">Sony FX cinema cameras, G-Master lenses & DJI aerial drones.</p>
              </div>

              <div className="glass-gold p-6 rounded-2xl border border-border text-center">
                <div className="w-12 h-12 rounded-xl bg-[hsl(38,92%,58%)]/10 text-[hsl(38,92%,58%)] flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="font-playfair font-bold text-base text-white mb-1">72-Hour Preview</h3>
                <p className="text-xs text-muted-foreground">Curated social-media ready photos delivered right after the wedding.</p>
              </div>

              <div className="glass-gold p-6 rounded-2xl border border-border text-center">
                <div className="w-12 h-12 rounded-xl bg-[hsl(38,92%,58%)]/10 text-[hsl(38,92%,58%)] flex items-center justify-center mx-auto mb-4">
                  <HardDrive className="w-6 h-6" />
                </div>
                <h3 className="font-playfair font-bold text-base text-white mb-1">Raw Data Backup</h3>
                <p className="text-xs text-muted-foreground">All original uncompressed 4K video clips & RAW/JPEG images preserved safely.</p>
              </div>

              <div className="glass-gold p-6 rounded-2xl border border-border text-center">
                <div className="w-12 h-12 rounded-xl bg-[hsl(38,92%,58%)]/10 text-[hsl(38,92%,58%)] flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-playfair font-bold text-base text-white mb-1">Zero Hidden Fees</h3>
                <p className="text-xs text-muted-foreground">All equipment, editing, albums, and deliverables clearly documented upfront.</p>
              </div>
            </div>
          </div>

          {/* ── Custom Quote Callout ─────────────────────────── */}
          <div className="mt-20 text-center">
            <div className="glass-gold rounded-3xl p-10 sm:p-12 border border-[hsl(38,92%,58%)]/30 max-w-3xl mx-auto shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[hsl(38,92%,58%)]/10 rounded-full blur-[80px] pointer-events-none" />
              
              <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-foreground mb-3">
                Need a Custom Package for Multiple Days?
              </h2>
              <p className="text-muted-foreground text-base max-w-xl mx-auto mb-8 font-cormorant italic">
                Every wedding is unique. We gladly customize our crew size, hours, and photobooks to match your celebration's itinerary and budget.
              </p>
              
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href={`https://wa.me/917400823680?text=${encodeURIComponent("Hi Himanshu, I would like to get a customized photography quote for my upcoming celebration.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold px-8 py-3.5 rounded-full font-semibold text-sm shadow-xl inline-flex items-center gap-2 cursor-pointer hover:scale-105 transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-black" />
                  <span>Chat on WhatsApp</span>
                </a>

                <Link href="/contact">
                  <span className="px-8 py-3.5 rounded-full font-semibold text-sm border border-border hover:border-white text-white/80 hover:text-white inline-flex items-center gap-2 cursor-pointer transition-colors">
                    <Calendar className="w-4 h-4" />
                    <span>Fill Booking Form</span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
