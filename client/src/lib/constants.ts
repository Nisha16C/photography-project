export const PHOTOGRAPHER_INFO = {
  name: "Himanshu Chaurasiya",
  phone: "+91 7400823680",
  email: "himanshu2015@gmail.com",
  address: "Dhawari, Lane No. 1, Satna, Madhya Pradesh",
  experience: "4+ years",
  specialties: ["Wedding Photography", "Pre-Wedding Shoots", "Event Photography"],
  instagram: "https://www.instagram.com/himanshu_photography_satna?igsh=MWhoem94b3VocWV0YQ==",
  youtube: "https://youtube.com/@himanshuchaurasiaphotography?si=iWoR5PuoQ_VpWU8v",
  whatsapp: "https://wa.me/917400823680"
};


// import local hero images
// Load home images via glob (avoids hard-coded file names / spacing issues)
// @ts-ignore - Vite import.meta.glob types may not be available in TS config
const homeModules = import.meta.glob('/src/assets/images/home/**/*.{jpg,jpeg,png,svg,webp}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const HOME_IMAGES = Object.values(homeModules);

// Build portfolio categories automatically from assets folder (Vite)
// This collects all images under /src/assets/images/portfolio/<Category>/*
// and groups them by the subdirectory name.
// @ts-ignore - Vite import.meta.glob types may not be available in TS config
// use new query/import format to return URLs
const portfolioModules = import.meta.glob('/src/assets/images/portfolio/**/*.{jpg,jpeg,png,webp,svg}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

// normalize folder name -> human readable (e.g., "Mehndi-Img" -> "Mehndi")
function beautifyFolderName(folder: string) {
  return folder
    .replace(/[-_]/g, ' ')
    .replace(/\b(img|img[s]?|images?)\b/gi, '') // drop common suffixes
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

// store arrays of { src, alt } for each category
const PORTFOLIO_CATEGORIES_BUILT: Record<string, { src: string; alt?: string }[]> = {};

Object.entries(portfolioModules).forEach(([fullPath, url]) => {
  // Example path: /src/assets/images/portfolio/Weddings-Img/360_F_4722.jpg
  const m = fullPath.match(/\/portfolio\/([^\/]+)\/([^\/]+)$/);
  const folderRaw = m ? m[1] : 'Uncategorized';
  const folder = beautifyFolderName(folderRaw);
  if (!PORTFOLIO_CATEGORIES_BUILT[folder]) PORTFOLIO_CATEGORIES_BUILT[folder] = [];
  const fileName = decodeURIComponent(fullPath.split('/').pop() || '');
  PORTFOLIO_CATEGORIES_BUILT[folder].push({ src: url, alt: fileName });
});

// flatten all images for default "All" portfolio
const ALL_PORTFOLIO_IMAGES = Object.values(PORTFOLIO_CATEGORIES_BUILT).flat();

// Exported maps
export const PORTFOLIO_CATEGORIES: Record<string, { src: string; alt?: string }[]> = PORTFOLIO_CATEGORIES_BUILT;

export const LOCAL_IMAGES = {
  // use glob-sourced home images (keeps exact filenames / spacing safe)
  home: HOME_IMAGES,
  profile: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
  portfolio: ALL_PORTFOLIO_IMAGES as { src: string; alt?: string }[],
  testimonials: [
    "https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
  ]
};
 
// Keep the old DUMMY_IMAGES for backward compatibility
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
