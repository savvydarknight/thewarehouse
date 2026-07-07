import { useEffect, useRef } from "react";

import { useHeaderHeight } from "../../index";
export function useOverlay(isActive) {
  const headerHeight = useHeaderHeight();
  const overlayRef = useRef(null);

  useEffect(() => {
    overlayRef.current = document.querySelector(".headerBodyOverlay");
  }, []);

  useEffect(() => {
    if (!overlayRef.current) return; // Use the stored reference!

    if (isActive) {
      overlayRef.current.style.top = `${headerHeight}px`;
      overlayRef.current.classList.remove("opacity-0", "pointer-events-none");
      overlayRef.current.classList.add("opacity-100", "pointer-events-auto");
    } else {
      overlayRef.current.classList.remove("opacity-100", "pointer-events-auto");
      overlayRef.current.classList.add("opacity-0", "pointer-events-none");
    }
  }, [isActive, headerHeight]);
}
