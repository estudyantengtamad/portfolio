import { useState, useEffect } from "react";

export function useSignalStrength() {
  const [bars, setBars] = useState(1);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollTop = window.scrollY || document.documentElement.scrollTop;
          const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (scrollHeight <= 10) {
            setBars(5);
          } else {
            const fraction = Math.min(1, Math.max(0, scrollTop / scrollHeight));
            const litCount = Math.min(5, Math.max(1, Math.ceil(fraction * 5)));
            setBars(litCount);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return bars;
}
