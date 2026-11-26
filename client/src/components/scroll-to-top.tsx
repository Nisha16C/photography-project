import { useEffect } from 'react';
import { useLocation } from 'wouter';

/**
 * ScrollToTop component that resets scroll position when route changes
 */
export default function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    // Scroll to top instantly when location changes
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [location]);

  return null; // This component doesn't render anything
}