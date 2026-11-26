import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Film, Sparkles, ExternalLink, Calendar, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { YOUTUBE_VIDEOS, type VideoItem } from "@/lib/constants";

const categories = ["All Films", "Wedding Films", "Pre-Wedding", "Teasers", "Ceremony"];

export default function Videos() {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [activeCategory, setActiveCategory] = useState("All Films");

  // Close modal with Esc key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedVideo(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Filter videos by category
  const filteredVideos = activeCategory === "All Films"
    ? YOUTUBE_VIDEOS
    : YOUTUBE_VIDEOS.filter((v) => v.category === activeCategory);

  return (
    <div className="pt-16 bg-background min-h-screen">
      {/* ── Hero / Header Section ───────────────────────────── */}
      <section className="pt-12 pb-16 relative overflow-hidden">
        {/* Ambient gold glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-48 bg-[hsl(38,92%,58%)]/5 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-2 mb-3">
              <Film className="w-4 h-4 text-[hsl(38,92%,58%)]" />
              <p className="text-[hsl(38,92%,58%)] text-xs font-cinzel tracking-[0.35em] uppercase">
                Cinematic Stories in Motion
              </p>
            </div>
            <h1 
              className="text-5xl sm:text-6xl font-bold mb-4 gradient-text-animated"
              style={{ fontFamily: "'Playfair Display', serif" }}
              data-testid="videos-title"
            >
              Video Gallery
            </h1>
            <div className="section-divider mb-5" />
            <p 
              className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-cormorant italic"
              data-testid="videos-subtitle"
            >
              Experience our filmmaking and artistic storytelling. Each film is crafted with high-definition cinematography, emotional pacing, and rich color grading.
            </p>
          </motion.div>

          {/* ── Category Filter Pills ────────────────────────── */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-14">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer ${
                  activeCategory === category
                    ? "bg-[hsl(38,92%,58%)] text-black shadow-[0_0_18px_rgba(212,175,55,0.4)] scale-105"
                    : "bg-card/80 text-muted-foreground hover:text-white hover:bg-card border border-border"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* ── Video Cards Grid ─────────────────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredVideos.map((video, index) => {
              const thumbnailUrl = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;

              return (
                <motion.div
                  key={video.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
                  className="group relative cursor-pointer"
                  onClick={() => setSelectedVideo(video)}
                  data-testid={`video-card-${index}`}
                >
                  <div className="glass-gold rounded-3xl overflow-hidden border border-[hsl(38,92%,58%)]/20 group-hover:border-[hsl(38,92%,58%)]/60 shadow-xl group-hover:shadow-[0_12px_40px_rgba(0,0,0,0.85)] transition-all duration-500 bg-card flex flex-col h-full">
                    {/* 16:9 Thumbnail Container */}
                    <div className="relative aspect-video w-full overflow-hidden bg-black">
                      <img 
                        src={thumbnailUrl}
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
                        loading="lazy"
                      />

                      {/* Dark cinematic gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-black/70 text-[hsl(38,92%,58%)] border border-[hsl(38,92%,58%)]/30 backdrop-blur-md shadow-sm">
                          {video.category}
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-black/60 text-white/90 border border-white/10 backdrop-blur-md">
                          {video.duration}
                        </span>
                      </div>

                      {/* Center Animated Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                        <div className="relative flex items-center justify-center">
                          {/* Pulsing ring on hover */}
                          <div className="absolute inset-0 rounded-full bg-[hsl(38,92%,58%)] opacity-0 group-hover:opacity-40 group-hover:animate-ping transition-all" />
                          <div className="w-16 h-16 rounded-full bg-[hsl(38,92%,58%)] text-black flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.7)] group-hover:scale-115 transition-transform duration-300">
                            <Play className="w-7 h-7 fill-black ml-1" />
                          </div>
                        </div>
                      </div>

                      {/* Watch Preview Indicator */}
                      <div className="absolute bottom-3 right-4 z-10 text-[11px] text-white/75 font-cinzel uppercase tracking-wider flex items-center gap-1 group-hover:text-[hsl(38,92%,58%)] transition-colors">
                        <span>Click to Play</span>
                        <Play className="w-3 h-3 fill-current" />
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 
                          className="text-xl sm:text-2xl font-playfair font-bold text-foreground mb-2 group-hover:text-[hsl(38,92%,58%)] transition-colors"
                          data-testid={`video-title-${index}`}
                        >
                          {video.title}
                        </h3>
                        <p 
                          className="text-sm text-muted-foreground leading-relaxed font-cormorant italic"
                          data-testid={`video-description-${index}`}
                        >
                          {video.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between">
                        <span className="text-xs font-semibold text-[hsl(38,92%,58%)] flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                          <span>Watch Cinematic Film</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                        
                        <a
                          href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          title="Open on YouTube"
                          className="text-muted-foreground hover:text-red-500 transition-colors p-1.5"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* ── Bottom Booking CTA ────────────────────────────── */}
          <div className="mt-20 text-center">
            <div className="glass-gold rounded-3xl p-10 sm:p-12 border border-[hsl(38,92%,58%)]/25 max-w-3xl mx-auto shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[hsl(38,92%,58%)]/10 rounded-full blur-[80px] pointer-events-none" />
              
              <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-foreground mb-3">
                Want a Cinematic Film for Your Wedding?
              </h2>
              <p className="text-muted-foreground text-base max-w-xl mx-auto mb-8 font-cormorant italic">
                From teaser highlights to complete royal wedding films, we direct, shoot, and color grade your memories with cinematic perfection.
              </p>
              
              <Link href="/contact">
                <span className="btn-gold px-10 py-4 rounded-full font-semibold text-base shadow-xl inline-flex items-center gap-3 cursor-pointer hover:scale-105 transition-all">
                  <Calendar className="w-4 h-4 text-black" />
                  Book Now
                  <ArrowRight className="w-4 h-4 text-black" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Interactive Cinema Video Lightbox Modal ─────────── */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[99990] flex items-center justify-center p-4 sm:p-6 select-none"
            style={{ cursor: "none" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            data-testid="video-modal"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-5 right-5 sm:top-7 sm:right-7 z-30 w-12 h-12 rounded-full bg-white/10 hover:bg-[hsl(38,92%,58%)] text-white hover:text-black flex items-center justify-center transition-all cursor-pointer shadow-lg"
              aria-label="Close Video Modal"
              data-testid="button-close-modal"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Content Box */}
            <motion.div
              className="w-full max-w-5xl rounded-3xl overflow-hidden bg-card border border-[hsl(38,92%,58%)]/30 shadow-[0_20px_70px_rgba(0,0,0,0.95)] relative z-20"
              style={{ cursor: "none" }}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Responsive 16:9 Iframe Embed */}
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${selectedVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              {/* Video Info Footer inside modal */}
              <div className="p-6 sm:p-7 bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[hsl(38,92%,58%)]/15 text-[hsl(38,92%,58%)] border border-[hsl(38,92%,58%)]/30">
                      {selectedVideo.category}
                    </span>
                    <span className="text-xs text-muted-foreground">• {selectedVideo.duration}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-playfair font-bold text-foreground">
                    {selectedVideo.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-cormorant italic mt-1">
                    {selectedVideo.description}
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-3">
                  <a
                    href={`https://www.youtube.com/watch?v=${selectedVideo.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full border border-border hover:border-red-500 text-xs font-semibold text-foreground hover:text-red-400 transition-all flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Watch on YouTube</span>
                  </a>
                  
                  <Link href="/contact" onClick={() => setSelectedVideo(null)}>
                    <span className="btn-gold px-5 py-2 rounded-full text-xs font-semibold text-black cursor-pointer shadow-md inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      Book Shoot
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
