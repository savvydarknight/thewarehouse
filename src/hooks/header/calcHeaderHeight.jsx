import { useState, useEffect } from "react";

export function useHeaderHeight() {
  const [headerHeight, setHeaderHeight] = useState(0);

  useEffect(() => {
    const updateHeaderHeight = () => {
      const headerContainer = document.querySelector(
        ".photorealisticRendering"
      );
      if (headerContainer) {
        setHeaderHeight(headerContainer.offsetHeight);
      }
    };

    updateHeaderHeight();

    window.addEventListener("resize", updateHeaderHeight);

    // Recalculate when DOM changes (using MutationObserver)
    const observer = new MutationObserver(updateHeaderHeight);
    const headerContainer = document.querySelector(".photorealisticRendering");
    if (headerContainer) {
      observer.observe(headerContainer, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["class", "style"],
      });
    }

    return () => {
      window.removeEventListener("resize", updateHeaderHeight);
      observer.disconnect();
    };
  }, []);

  return headerHeight;
}
