import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { PORTFOLIO_CATEGORIES, LOCAL_IMAGES } from "@/lib/constants";
import { Camera, ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";

interface FeaturedItem {
  id: string;
  category: string;
  src: string;
  alt: string;
}

export default function FeaturedWork() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Extract top photos across all categories for the slider
  const featuredItems: FeaturedItem[] = Object.entries(PORTFOLIO_CATEGORIES).flatMap(
    ([category, items]) => {
      const getSrc = (i: any) => (typeof i === "string" ? i : i?.src || "");
      return items.slice(0, 2).map((item, idx) => ({
        id: `${category}-${idx}`,
        category,
        src: getSrc(item),
        alt: typeof item === "string" ? `${category} Photo` : item?.alt || `${category} Photo`,
      }));
    }
  );

  // Fallback if no images found
  const items = featuredItems.length > 0
    ? featuredItems
    : (LOCAL_IMAGES.portfolio || []).slice(0, 8).map((img, i) => ({
        id: `portfolio-${i}`,
        category: "Featured",
        src: img.src,
        alt: img.alt || "Featured Photography",
      }));

  // Update arrow button active states on scroll
  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  // Scroll smoothly left or right
  const scroll = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = el.clientWidth * 0.75;
    el.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  // Auto-slide effect from left to right smoothly
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      const el = scrollContainerRef.current;
      if (!el) return;

      // When reaching the right end, loop back smoothly to start
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 20) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 340, behavior: "smooth" });
      }
    }, 3200);

    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section className="py-20 bg-background relative overflow-hidden border-t border-[hsl(38,92%,58%)]/15">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[hsl(38,92%,58%)]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Left / Right Slider Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-[hsl(38,92%,58%)]" />
              <p className="text-[hsl(38,92%,58%)] text-xs font-cinzel tracking-[0.35em] uppercase">
                Captured Moments
              </p>
            </div>
            <h2 className="text-4xl sm:text-5xl font-playfair font-bold text-foreground" data-testid="featured-work-title">
              Featured Work
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[hsl(38,92%,58%)] to-transparent mt-3 mb-4" />
            <p className="text-muted-foreground text-base max-w-xl font-cormorant italic" data-testid="featured-work-subtitle">
              Slide through our handpicked collection of weddings, pre-weddings, and festive celebrations across Madhya Pradesh.
            </p>
          </motion.div>

          {/* Slider Arrow Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                canScrollLeft
                  ? "border-[hsl(38,92%,58%)] text-[hsl(38,92%,58%)] hover:bg-[hsl(38,92%,58%)] hover:text-black shadow-md"
                  : "border-border text-muted-foreground/40 cursor-not-allowed"
              }`}
              aria-label="Slide Left"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                canScrollRight
                  ? "border-[hsl(38,92%,58%)] text-[hsl(38,92%,58%)] hover:bg-[hsl(38,92%,58%)] hover:text-black shadow-md"
                  : "border-border text-muted-foreground/40 cursor-not-allowed"
              }`}
              aria-label="Slide Right"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* ── Horizontal Scrolling Carousel ───────────────────── */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex gap-6 overflow-x-auto scrollbar-none py-4 px-1 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              className="snap-start shrink-0 w-[280px] sm:w-[320px] lg:w-[340px] group cursor-pointer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              viewport={{ once: true }}
              data-testid={`featured-image-${index}`}
            >
              <Link href={`/portfolio?category=${encodeURIComponent(item.category)}`}>
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] border border-[hsl(38,92%,58%)]/20 shadow-xl group-hover:border-[hsl(38,92%,58%)]/60 transition-all duration-500 bg-card">
                  {/* Photo Image */}
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-300" />

                  {/* Top Category Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-black/60 text-[hsl(38,92%,58%)] border border-[hsl(38,92%,58%)]/30 backdrop-blur-md shadow-sm">
                      {item.category}
                    </span>
                  </div>

                  {/* Top Right Camera Icon */}
                  <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-9 h-9 rounded-full bg-[hsl(38,92%,58%)] text-black flex items-center justify-center shadow-lg">
                      <Camera className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Bottom Caption & View Gallery link */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                    <h3 className="text-xl font-playfair font-bold text-white mb-1 group-hover:text-[hsl(38,92%,58%)] transition-colors">
                      {item.category}
                    </h3>
                    <p className="text-xs text-white/70 flex items-center gap-1.5 font-medium group-hover:text-white transition-colors">
                      <span>Explore Gallery</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[hsl(38,92%,58%)] group-hover:translate-x-1 transition-transform" />
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA to view full portfolio */}
        <div className="mt-12 text-center">
          <Link href="/portfolio">
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[hsl(38,92%,58%)] hover:text-white transition-colors cursor-pointer group">
              <span>View Complete Portfolio Gallery</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
