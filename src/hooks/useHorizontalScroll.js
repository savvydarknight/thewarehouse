import { useRef, useState, useEffect, useCallback } from "react";

export default function useHorizontalScroll(itemSelector = ".scroll-item") {
    const containerRef = useRef(null);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);

    const updateButtonStates = useCallback(() => {
        const container = containerRef.current;
        if (!container) return;

        const { scrollLeft, scrollWidth, clientWidth } = container;
        const tolerance = 2;

        // ✅ Disable both buttons if everything fits
        if (scrollWidth <= clientWidth + tolerance) {
            setCanScrollPrev(false);
            setCanScrollNext(false);
            return;
        }

        setCanScrollPrev(scrollLeft > tolerance);
        setCanScrollNext(scrollLeft + clientWidth < scrollWidth - tolerance);
    }, []);

    const scrollByVisibleItems = (direction = 1) => {
        const container = containerRef.current;
        if (!container) return;

        const item = container.querySelector(itemSelector);
        if (!item) return;

        const itemWidth = item.offsetWidth;
        const containerWidth = container.clientWidth;

        const itemsPerView = Math.floor(containerWidth / itemWidth);
        if (itemsPerView <= 0) return;

        const scrollAmount = itemWidth * itemsPerView * direction;

        // ✅ Instant + fast smooth
        container.scrollBy({
            left: scrollAmount,
            behavior: "smooth", // fast smooth glide
        });
    };

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        updateButtonStates();

        const isTouchDevice = "ontouchstart" in window;

        if (isTouchDevice) {
            // 🔹 Touch devices: hide buttons forever
            container.parentElement.classList.add("touch-hide-buttons");

            let hideTimeout;

            const showWhileScrolling = () => {
                // Show scrollbar smoothly
                container.classList.add("show-scrollbar");
                container.style.scrollbarColor = "rgba(0, 0, 0, 0.3) transparent";
                container.style.transition = "scrollbar-color 0.3s ease-in-out";

                clearTimeout(hideTimeout);
                hideTimeout = setTimeout(() => {
                    // Hide scrollbar smoothly
                    container.style.scrollbarColor = "rgba(0, 0, 0, 0) transparent";
                    setTimeout(() => {
                        container.classList.remove("show-scrollbar");
                        // Reset styles after fade out completes
                        setTimeout(() => {
                            container.style.transition = "";
                            container.style.scrollbarColor = "";
                        }, 250);
                    }, 400);
                }, 500);
            };

            container.addEventListener("scroll", showWhileScrolling);

            return () => {
                container.removeEventListener("scroll", showWhileScrolling);
                clearTimeout(hideTimeout);
            };
        } else {
            // 🔹 Desktop hover: buttons + scrollbar
            const show = () => {
                container.classList.add("show-scrollbar");
                container.parentElement.classList.add("show-buttons");
            };
            const hide = () => {
                container.classList.remove("show-scrollbar");
                container.parentElement.classList.remove("show-buttons");
            };

            const parent = container.parentElement;

            parent.addEventListener("mouseenter", show);
            parent.addEventListener("mouseleave", hide);

            container.addEventListener("scroll", updateButtonStates);
            window.addEventListener("resize", updateButtonStates);

            return () => {
                parent.removeEventListener("mouseenter", show);
                parent.removeEventListener("mouseleave", hide);
                container.removeEventListener("scroll", updateButtonStates);
                window.removeEventListener("resize", updateButtonStates);
            };
        }
    }, [updateButtonStates]);


    return { containerRef, canScrollPrev, canScrollNext, scrollByVisibleItems, updateButtonStates };
}
