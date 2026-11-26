import { useState, useEffect } from "react";
import {
  getInitialPortfolioCategories,
  syncGitHubImages,
  type PortfolioCategoryMap,
  type PortfolioImageItem,
} from "@/lib/portfolio-data";

export function usePortfolio() {
  const [categories, setCategories] = useState<PortfolioCategoryMap>(getInitialPortfolioCategories);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setIsSyncing(true);

    syncGitHubImages()
      .then((remote) => {
        if (isMounted && remote) {
          setCategories(remote);
        }
      })
      .catch((err) => {
        console.warn("Portfolio sync error:", err);
      })
      .finally(() => {
        if (isMounted) setIsSyncing(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const allImages: PortfolioImageItem[] = Object.values(categories).flat();

  return {
    categories,
    allImages,
    isSyncing,
  };
}
