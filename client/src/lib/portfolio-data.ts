import githubInitialData from "./github-data.json";

export interface PortfolioImageItem {
  src: string;
  alt: string;
  category: string;
  path: string;
}

export type PortfolioCategoryMap = Record<string, PortfolioImageItem[]>;

// Directory name to display name mapping
export const DIR_CATEGORY_MAP: Record<string, string> = {
  "Wedding-Films": "Weddings",
  "Pre-Wedding": "Pre-Wedding",
  "Haldi-Mehndi": "Haldi & Mehndi",
  "Engagement": "Engagement",
  "Birthdays": "Birthdays",
  "Commercial-Shoots": "Commercial Shoots",
  "Corporate-Events": "Corporate Events",
  "Family-Lifestyle": "Family & Lifestyle",
  "Maternity-Baby": "Maternity & Baby",
};

export function formatCategoryName(dir: string): string {
  if (DIR_CATEGORY_MAP[dir]) return DIR_CATEGORY_MAP[dir];
  return dir
    .replace(/[-_]/g, " ")
    .replace(/\b(img|images)\b/gi, "")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

// Fallback initial dataset containing all 70 real photography images from repo
export const FALLBACK_PORTFOLIO_CATEGORIES: PortfolioCategoryMap = githubInitialData as PortfolioCategoryMap;

const STORAGE_KEY = "himanshu_portfolio_github_cache_v2";

/**
 * Get initial categories either from localStorage cache or fallback bundled data
 */
export function getInitialPortfolioCategories(): PortfolioCategoryMap {
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && typeof parsed === "object" && Object.keys(parsed).length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore JSON or localStorage errors
    }
  }
  return FALLBACK_PORTFOLIO_CATEGORIES;
}

/**
 * Asynchronously fetch the latest tree from GitHub repository.
 * If new images or directories have been committed, this dynamically parses
 * and updates local cache so they show up automatically in the portfolio.
 */
export async function syncGitHubImages(): Promise<PortfolioCategoryMap | null> {
  const GITHUB_REPO = "Nisha16C/wedding-images";
  const BRANCH = "main";
  const API_URL = `https://api.github.com/repos/${GITHUB_REPO}/git/trees/${BRANCH}?recursive=1`;

  try {
    const res = await fetch(API_URL, {
      headers: {
        Accept: "application/vnd.github.v3+json",
      },
    });

    if (!res.ok) {
      console.warn(`GitHub API returned status ${res.status}, keeping cached portfolio data.`);
      return null;
    }

    const data = await res.json();
    if (!data || !Array.isArray(data.tree)) {
      return null;
    }

    const newCategories: PortfolioCategoryMap = {};

    // Initialize all standard categories in exact desired display order
    const standardCategories = [
      "Weddings",
      "Pre-Wedding",
      "Haldi & Mehndi",
      "Engagement",
      "Birthdays",
      "Commercial Shoots",
      "Corporate Events",
      "Family & Lifestyle",
      "Maternity & Baby",
    ];
    for (const cat of standardCategories) {
      newCategories[cat] = [];
    }

    for (const item of data.tree) {
      if (item.type === "blob" && /\.(jpe?g|png|webp)$/i.test(item.path)) {
        const parts = item.path.split("/");
        if (parts.length >= 2) {
          const dir = parts[0];
          const fileName = parts.slice(1).join("/");
          const categoryName = formatCategoryName(dir);

          if (!newCategories[categoryName]) {
            newCategories[categoryName] = [];
          }

          // jsDelivr CDN provides ultra-fast global cached delivery of GitHub images
          const cdnUrl = `https://cdn.jsdelivr.net/gh/${GITHUB_REPO}@${BRANCH}/${item.path}`;

          newCategories[categoryName].push({
            src: cdnUrl,
            alt: `${categoryName} Photography - ${fileName}`,
            category: categoryName,
            path: item.path,
          });
        }
      }
    }

    // Clean up empty categories if any
    for (const key of Object.keys(newCategories)) {
      if (newCategories[key].length === 0) {
        // keep fallback items if remote didn't have it
        if (FALLBACK_PORTFOLIO_CATEGORIES[key]) {
          newCategories[key] = FALLBACK_PORTFOLIO_CATEGORIES[key];
        } else {
          delete newCategories[key];
        }
      }
    }

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newCategories));
      } catch {
        // quota exceeded or private mode
      }
    }

    return newCategories;
  } catch (err) {
    console.warn("Failed to sync GitHub images dynamically:", err);
    return null;
  }
}
