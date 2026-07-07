import React, { useEffect, useState, useRef } from "react";
import ShimmerPlaceholder from "../ShimmerPlaceholder";
import { Eye } from "lucide-react";

export default function RecentlyViewed({ data = [], loading = false }) {
  const [visibleItems, setVisibleItems] = useState([]);
  const [showPrevButton, setShowPrevButton] = useState(false);
  const [showNextButton, setShowNextButton] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (data.length > 0) {
      setVisibleItems(data.slice(0, Math.min(data.length, 10)));
    }
  }, [data]);

  useEffect(() => {
    if (data.length > 0 && containerRef.current) {
      const container = containerRef.current;
      const hasHorizontalScroll = container.scrollWidth > container.clientWidth;
      setShowNextButton(hasHorizontalScroll);
      setShowPrevButton(false);

      // Re-check after a short delay to ensure DOM is fully rendered
      setTimeout(() => {
        const container = containerRef.current;
        if (container) {
          const hasHorizontalScroll =
            container.scrollWidth > container.clientWidth;
          setShowNextButton(hasHorizontalScroll);
        }
      }, 100);
    }
  }, [data, visibleItems]);

  const scrollToNext = () => {
    if (containerRef.current) {
      const container = containerRef.current;
      const itemWidth = 96; // w-24 = 96px
      const gap = 10; // gap-2.5 = 10px
      const totalItemWidth = itemWidth + gap;
      const visibleItemsCount = Math.floor(
        container.clientWidth / totalItemWidth
      );
      const currentScroll = container.scrollLeft;
      const newScroll = currentScroll + visibleItemsCount * totalItemWidth;

      container.scrollTo({ left: newScroll, behavior: "smooth" });
    }
  };

  const scrollToPrev = () => {
    if (containerRef.current) {
      const container = containerRef.current;
      const itemWidth = 96; // w-24 = 96px
      const gap = 10; // gap-2.5 = 10px
      const totalItemWidth = itemWidth + gap;
      const visibleItemsCount = Math.floor(
        container.clientWidth / totalItemWidth
      );
      const currentScroll = container.scrollLeft;
      const newScroll = Math.max(
        0,
        currentScroll - visibleItemsCount * totalItemWidth
      );

      container.scrollTo({ left: newScroll, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    if (containerRef.current) {
      const container = containerRef.current;
      const scrollLeft = container.scrollLeft;
      const scrollWidth = container.scrollWidth;
      const clientWidth = container.clientWidth;

      setShowPrevButton(scrollLeft > 5);
      setShowNextButton(scrollLeft + clientWidth < scrollWidth - 5);
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver(() => {
      if (containerRef.current) {
        const container = containerRef.current;
        const hasHorizontalScroll =
          container.scrollWidth > container.clientWidth;
        const scrollLeft = container.scrollLeft;
        const scrollWidth = container.scrollWidth;
        const clientWidth = container.clientWidth;

        setShowPrevButton(scrollLeft > 5);
        setShowNextButton(
          hasHorizontalScroll && scrollLeft + clientWidth < scrollWidth - 5
        );
      }
    });

    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className="p-4 border-b border-gray-100 hidden invisible">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <Eye className="w-4 h-4 text-gray-500" /> Recently Viewed
        </h3>
        {data.length > 10 && (
          <a
            href="/recently-viewed"
            className="text-xs text-blue-600 hover:underline"
          >
            View all
          </a>
        )}
      </div>

      {loading ? (
        <div className="flex gap-3 overflow-x-auto">
          {[...Array(Math.max(4, Math.min(8, data.length || 6)))].map(
            (_, i) => (
              <ShimmerPlaceholder
                key={i}
                variant="rect"
                className="w-24 h-36 rounded-lg flex-shrink-0"
              />
            )
          )}
        </div>
      ) : (
        <div className="relative">
          {/* Desktop Navigation Buttons - Only show when items > visible in container */}
          {data.length > 0 && (
            <>
              <button
                className={`hidden md:flex text-black text-xl absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white border border-gray-300 shadow-lg rounded-full w-9 h-9 items-center justify-center hover:bg-gray-50 hover:border-gray-400 hover:shadow-xl active:scale-95 transition-all duration-200 -ml-4 ${
                  !showPrevButton ? "opacity-0 pointer-events-none" : ""
                }`}
                onClick={scrollToPrev}
              >
                <span className="flex items-center justify-center w-full h-full -mt-1">
                  ‹
                </span>
              </button>
              <button
                className={`hidden md:flex text-black text-xl absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white border border-gray-300 shadow-lg rounded-full w-9 h-9 items-center justify-center hover:bg-gray-50 hover:border-gray-400 hover:shadow-xl active:scale-95 transition-all duration-200 -mr-4 ${
                  !showNextButton ? "opacity-0 pointer-events-none" : ""
                }`}
                onClick={scrollToNext}
              >
                <span className="flex items-center justify-center w-full h-full -mt-1">
                  ›
                </span>
              </button>
            </>
          )}

          {/* Items Container */}
          <div
            ref={containerRef}
            className="flex w-full gap-2.5 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden scroll-smooth"
            onScroll={handleScroll}
          >
            {(visibleItems.length > 0 ? visibleItems : data.slice(0, 10)).map(
              (item, i) => (
                <a
                  key={i}
                  href={item.productLink}
                  className="flex flex-col items-start gap-1 w-24 flex-shrink-0 rounded-lg hover:bg-gray-100 border border-gray-100"
                >
                  <img
                    src={item.productImage}
                    alt={item.name}
                    className="w-full h-22 object-cover rounded-md border border-gray-200"
                  />
                  <div className="flex flex-col w-full px-1 pb-1">
                    <span className="text-xs text-gray-800 font-medium truncate">
                      {item.name}
                    </span>
                    <span className="text-[11px] hidden text-gray-500 truncate">
                      {item.brand}
                    </span>
                  </div>
                </a>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
