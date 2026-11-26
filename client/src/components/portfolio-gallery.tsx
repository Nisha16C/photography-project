import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import Lightbox from "./lightbox";
import { usePortfolio } from "@/hooks/use-portfolio";
import { Camera, Sparkles, RefreshCw, ZoomIn } from "lucide-react";

export default function PortfolioGallery() {
  const [location, setLocation] = useLocation();
  const search = location.split("?")[1] || "";
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const urlCategory = params.get("category");

  const { categories, allImages, isSyncing } = usePortfolio();

  // local selected category state so UI buttons control gallery
  const [selectedCategory, setSelectedCategory] = useState<string | null>(urlCategory || null);

  // keep local selection in sync when URL changes (e.g. clicking FeaturedWork links)
  useEffect(() => {
    setSelectedCategory(urlCategory || null);
  }, [urlCategory]);

  // images is an array of { src, alt?, category? }
  const images = useMemo(() => {
    const active = selectedCategory || urlCategory;
    if (active && categories[active]) {
      return categories[active];
    }
    // default: show all images (flattened)
    return allImages;
  }, [selectedCategory, urlCategory, categories, allImages]);

  // build category list for buttons (preserve desired order)
  const categoryList = useMemo(() => {
    return ["All", ...Object.keys(categories)];
  }, [categories]);

  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (src: string, index: number) => {
    setLightboxImage(src);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  const nextImage = () => {
    if (images.length === 0) return;
    const nextIndex = (lightboxIndex + 1) % images.length;
    setLightboxIndex(nextIndex);
    setLightboxImage(images[nextIndex].src);
  };

  const prevImage = () => {
    if (images.length === 0) return;
    const prevIndex = lightboxIndex === 0 ? images.length - 1 : lightboxIndex - 1;
    setLightboxIndex(prevIndex);
    setLightboxImage(images[prevIndex].src);
  };

  return (
    <section className="py-16 bg-background min-h-screen relative overflow-hidden">
      {/* Ambient gold glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-48 bg-[hsl(38,92%,58%)]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Camera className="w-4 h-4 text-[hsl(38,92%,58%)]" />
            <p className="text-[hsl(38,92%,58%)] text-xs font-cinzel tracking-[0.35em] uppercase">
              Curated Photography Portfolio
            </p>
          </div>
          <h1 
            className="text-5xl sm:text-6xl font-bold mb-4 gradient-text-animated"
            style={{ fontFamily: "'Playfair Display', serif" }}
            data-testid="portfolio-title"
          >
            Portfolio Gallery
          </h1>
          <div className="section-divider mb-5" />
          <p 
            className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-cormorant italic"
            data-testid="portfolio-subtitle"
          >
            Explore our authentic collection of Indian weddings, pre-weddings, haldi-mehndi ceremonies, birthdays, and corporate events across Madhya Pradesh.
          </p>
          
          {/* Subtle Live Sync Indicator */}
          {isSyncing && (
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card/60 border border-[hsl(38,92%,58%)]/20 text-[11px] text-[hsl(38,92%,58%)] font-mono">
              <RefreshCw className="w-3 h-3 animate-spin" />
              <span>Syncing with GitHub gallery...</span>
            </div>
          )}
        </motion.div>
        
        {/* Category buttons */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categoryList.map((cat) => {
            const isAll = cat === "All";
            const active = (isAll && !selectedCategory && !urlCategory) || (!isAll && (selectedCategory === cat || urlCategory === cat));
            const count = isAll ? allImages.length : (categories[cat]?.length || 0);

            return (
              <button
                key={cat}
                onClick={() => {
                  const newCat = isAll ? null : cat;
                  setSelectedCategory(newCat);
                  setLocation(newCat ? `/portfolio?category=${encodeURIComponent(newCat)}` : "/portfolio", { replace: false });
                }}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
                  active 
                    ? "bg-[hsl(38,92%,58%)] text-black shadow-[0_0_18px_rgba(212,175,55,0.4)] scale-105" 
                    : "bg-card/80 text-muted-foreground hover:text-white hover:bg-card border border-border"
                }`}
                data-testid={`category-btn-${cat}`}
              >
                <span>{cat}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${active ? "bg-black/20 text-black font-mono font-bold" : "bg-white/10 text-muted-foreground font-mono"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
        
        {/* Masonry Gallery Grid */}
        <motion.div 
          className="masonry-grid"
          layout
        >
          <AnimatePresence>
            {images.map((image, index) => {
              const src = image.src;
              const alt = image.alt || `Photography sample ${index + 1}`;
              const cat = image.category || "Himanshu Photography";

              return (
                <motion.div
                  key={`${src}-${index}`}
                  className="masonry-item cursor-pointer group relative overflow-hidden rounded-2xl mb-6"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: (index % 12) * 0.04 }}
                  whileHover={{ y: -4 }}
                  onClick={() => openLightbox(src, index)}
                  data-testid={`gallery-item-${index}`}
                >
                  <div className="relative overflow-hidden rounded-2xl border border-[hsl(38,92%,58%)]/20 group-hover:border-[hsl(38,92%,58%)]/60 shadow-lg group-hover:shadow-[0_12px_35px_rgba(0,0,0,0.8)] transition-all duration-500 bg-card">
                    <img 
                      src={src}
                      alt={alt}
                      className="w-full h-auto object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    
                    {/* Dark gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                      {/* Top Action Badge */}
                      <div className="flex justify-end">
                        <div className="w-9 h-9 rounded-full bg-[hsl(38,92%,58%)] text-black flex items-center justify-center shadow-lg">
                          <ZoomIn className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Bottom Image Info */}
                      <div>
                        <span className="text-[10px] uppercase font-cinzel tracking-wider text-[hsl(38,92%,58%)]">
                          {cat}
                        </span>
                        <p className="text-sm font-playfair font-semibold text-white drop-shadow-md">
                          {alt.replace(/\.[^/.]+$/, "")}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox for Full-screen Preview */}
      <Lightbox
        isOpen={!!lightboxImage}
        imageSrc={lightboxImage || ""}
        imageAlt={images[lightboxIndex]?.alt || "Photography View"}
        onClose={closeLightbox}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </section>
  );
}
