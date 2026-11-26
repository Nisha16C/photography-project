export const PHOTOGRAPHER_INFO = {
  name: "Himanshu Chaurasiya",
  phone: "+91 7400823680",
  email: "himanshuchaurasiaya5811@gmail.com",
  address: "Dhawari, Lane No. 1, Satna, Madhya Pradesh",
  experience: "5+ years",
  specialties: ["Wedding Photography", "Pre-Wedding Shoots", "Event Photography"],
  instagram: "https://www.instagram.com/satna_wedding_photographer?avpt=MWhoem94b3VocWV0YQ==",
  youtube: "https://youtube.com/@himanshuchaurasiaphotography?si=iWoR5PuoQ_VpWU8v",
  whatsapp: "https://wa.me/917400823680"
};


import {
  FALLBACK_PORTFOLIO_CATEGORIES,
  type PortfolioCategoryMap,
  type PortfolioImageItem,
} from "./portfolio-data";

// Fallback high-definition hero images directly from the GitHub repository
export const HERO_SLIDESHOW_IMAGES = [
  "https://cdn.jsdelivr.net/gh/Nisha16C/wedding-images@main/Wedding-Films/image-1.jpg",
  "https://cdn.jsdelivr.net/gh/Nisha16C/wedding-images@main/Pre-Wedding/image-1.jpg",
  "https://cdn.jsdelivr.net/gh/Nisha16C/wedding-images@main/Haldi-Mehndi/image-4.jpg",
  "https://cdn.jsdelivr.net/gh/Nisha16C/wedding-images@main/Wedding-Films/image-7.jpg",
  "https://cdn.jsdelivr.net/gh/Nisha16C/wedding-images@main/Commercial-Shoots/image-4.jpg",
  "https://cdn.jsdelivr.net/gh/Nisha16C/wedding-images@main/Engagement/image-1.jpg",
];

// All 70 real photography images across all 9 categories
export const PORTFOLIO_CATEGORIES: PortfolioCategoryMap = FALLBACK_PORTFOLIO_CATEGORIES;

const ALL_PORTFOLIO_IMAGES = Object.values(PORTFOLIO_CATEGORIES).flat();

export const LOCAL_IMAGES = {
  home: HERO_SLIDESHOW_IMAGES,
  profile: "https://cdn.jsdelivr.net/gh/Nisha16C/wedding-images@main/Commercial-Shoots/image-1.jpg",
  portfolio: ALL_PORTFOLIO_IMAGES as { src: string; alt?: string }[],
  testimonials: [],
};

// Keep old reference for backward compatibility
export const DUMMY_IMAGES = LOCAL_IMAGES;
 
export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  category: string;
  duration: string;
  description: string;
}

export const YOUTUBE_VIDEOS: VideoItem[] = [
  {
    id: "v1",
    youtubeId: "8L0-YnyimF0",
    title: "Cinematic Wedding Highlights Film",
    category: "Wedding Films",
    duration: "Full HD",
    description: "An emotional, beautifully captured wedding story capturing authentic candid moments and sacred rituals.",
  },
  {
    id: "v2",
    youtubeId: "4JKNfOfwcCE",
    title: "Royal Wedding Teaser & Story",
    category: "Teasers",
    duration: "4K Cinema",
    description: "A fast-paced, artistic teaser highlighting the grand celebration, bride entry, and family emotions.",
  },
  {
    id: "v3",
    youtubeId: "8YjmTQU9pfo",
    title: "Romantic Pre-Wedding Film",
    category: "Pre-Wedding",
    duration: "Full HD",
    description: "Dreamy pre-wedding shoot with scenic landscapes, cinematic color grading, and intimate couple moments.",
  },
  {
    id: "v4",
    youtubeId: "85gXY1PQF3I",
    title: "Traditional Haldi & Mehndi Celebration",
    category: "Ceremony",
    duration: "Full HD",
    description: "Vibrant yellow tones, playful laughter, and traditional Indian ceremony rituals captured with lively rhythm.",
  },
  {
    id: "v5",
    youtubeId: "iLYfR3aH5XU",
    title: "Grand Varmala & Royal Stage Moments",
    category: "Wedding Films",
    duration: "4K Cinema",
    description: "Spectacular stage fireworks, emotional vows, and unforgettable moments from the main wedding celebration.",
  },
  {
    id: "v6",
    youtubeId: "-4rmg3bP8Qk",
    title: "Engagement & Ring Ceremony Highlights",
    category: "Ceremony",
    duration: "Full HD",
    description: "Special celebration of two families coming together with exchanging of rings and candid family portraits.",
  },
  {
    id: "v7",
    youtubeId: "Y0yGVjZqaAc",
    title: "Luxury Wedding Film Teaser",
    category: "Teasers",
    duration: "4K Cinema",
    description: "High-fashion aesthetic, rich visual storytelling, and luxury wedding highlights edited with modern cinema style.",
  },
  {
    id: "v8",
    youtubeId: "XB5Hp1nlZ_w",
    title: "Unforgettable Wedding Story & Emotions",
    category: "Wedding Films",
    duration: "Full HD",
    description: "Complete storytelling wedding film with heartwarming smiles, celebrations, and timeless memories.",
  },
];

export const LOCAL_VIDEOS = YOUTUBE_VIDEOS;
