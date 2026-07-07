import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "../../styles/homePage/slider.css";
import formatTitle from "../../uninests/formats/formatTitle";
import { ShimmerPlaceholder } from "../../index";

export default function Slider() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        fetch("/backend/productData/homeSliderCarousel.json")
            .then((res) => res.json())
            .then((data) => setItems(data))
            .catch(() => setItems([]));
    }, []);

    if (!items || items.length === 0)
        return (
            <div className="mx-w w-full h-[27vh] md:h-[50vh] px-3 pt-3 md:px-0 text-gray-700">
                <div className="w-full h-full flex items-center justify-center">
                    <ShimmerPlaceholder className="w-full h-full" />
                </div>
            </div>

        );

    return (
        <div className="uXsCt735Hd9s0v">
            <div className="mx-w px-3 pt-3 md:px-0 h-full w-full h-[27vh] md:h-[50vh]">
                <Carousel items={items} />
            </div>
        </div>
    );
}

// ----------------------------------------
// 🔮 Carousel Component
// ----------------------------------------
function Carousel({ items }) {
    const [active, setActive] = useState(1); // start from 1 (since 0 = last clone)
    const [isTransitioning, setIsTransitioning] = useState(true);
    const intervalRef = useRef(null);
    const touchStartX = useRef(0);

    // Create extended list for infinite loop illusion
    const extendedItems = [
        items[items.length - 1], // clone last to start
        ...items,
        items[0], // clone first at end
    ];

    const length = items.length;

    // --- Auto Slide ---
    const startAutoSlide = () => {
        stopAutoSlide();
        intervalRef.current = setInterval(() => {
            setIsTransitioning(true);
            setActive((prev) => prev + 1);
        }, 6000); // ⏱ smoother, consistent pacing
    };

    const stopAutoSlide = () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
    };

    useEffect(() => {
        if (length > 0) startAutoSlide();
        return stopAutoSlide;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [length]);

    // 🖼️ Preload images once
    useEffect(() => {
        items.forEach(i => { const img = new Image(); img.src = i.img; });
    }, [items]);

    // 🧠 Handle tab visibility
    useEffect(() => {
        const onVisibilityChange = () => {
            if (document.hidden) stopAutoSlide();
            else {
                setIsTransitioning(false);
                startAutoSlide();
            }
        };
        document.addEventListener("visibilitychange", onVisibilityChange);
        return () => document.removeEventListener("visibilitychange", onVisibilityChange);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ✅ Clamp active safely (moved inside effect to prevent re-render loop)
    useEffect(() => {
        setActive(prev => Math.min(Math.max(prev, 1), length));
    }, [length]);

    // Navigation
    const navigateNext = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setActive((prev) => prev + 1);
        stopAutoSlide();
        startAutoSlide();
    };

    const navigatePrev = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setActive((prev) => prev - 1);
        stopAutoSlide();
        startAutoSlide();
    };

    // --- Handle Transition End  ---
    const handleTransitionEnd = () => {
        setIsTransitioning(false);

        if (active === extendedItems.length - 1) {
            // instantly jump to first real slide
            requestAnimationFrame(() => {
                setActive(1);
                setIsTransitioning(false);
            });
        } else if (active === 0) {
            // instantly jump to last real slide
            requestAnimationFrame(() => {
                setActive(length);
                setIsTransitioning(false);
            });
        }
    };

    // 👆 Swipe
    const handleTouchStart = (e) => (touchStartX.current = e.touches[0].clientX);
    const handleTouchEnd = (e) => {
        const diff = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(diff) < 40) return;
        if (diff > 0) navigatePrev();
        else navigateNext();
    };

    // 🎬 Transition style
    const sliderStyle = {
        transform: `translateX(-${active * 100}%)`,
        transition: isTransitioning
            ? "transform 750ms cubic-bezier(0.22,1,0.36,1)"
            : "none",
    };

    return (
        <section
            aria-label="Homepage Promotions Carousel"
            aria-roledescription="carousel"
            aria-live="polite"
            className="relative w-full h-full overflow-hidden isolate touch-pan-y rounded-[10px]"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        // onMouseEnter={stopAutoSlide} // pause on hover (desktop)
        // onMouseLeave={startAutoSlide} // resume
        >
            <div className="slider-wrapper h-full">
                <div
                    className="slider h-full w-full aspect-[16/9] flex will-change-transform"
                    style={sliderStyle}
                    onTransitionEnd={handleTransitionEnd}
                >
                    {extendedItems.map((item, index) => (
                        <div key={index} className="flex-none w-full relative">
                            <img
                                src={item.img}
                                alt={formatTitle(item.title)}
                                className="w-full h-full object-cover object-[center_30%] will-change-transform"
                            />

                            {/* ✨ Gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent backdrop-blur-[2px]" />

                            {/* Text + CTA */}
                            <div className="absolute inset-0 flex flex-col items-start justify-center px-6 sm:px-12 md:px-24 text-white">
                                <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold drop-shadow-md leading-tight max-w-2xl">
                                    {item.headline}
                                </h2>
                                <p className="text-base sm:text-lg md:text-xl mt-3 text-gray-200 max-w-xl">
                                    {item.subtext}
                                </p>
                                <div className="flex gap-4 mt-6">
                                    {item.ctas?.map((cta, i) => (
                                        <a
                                            key={i}
                                            href={cta.link}
                                            className={`px-5 py-2.5 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 ${i === 0
                                                ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20"
                                                : "bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30"
                                                }`}
                                        >
                                            {cta.label}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>


            {/* Controls */}
            <button
                onClick={navigatePrev}
                className="hidden sm:flex absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2.5 rounded-full transition z-20"
                aria-label="Previous"
            >
                <ChevronLeft size={28} />
            </button>

            <button
                onClick={navigateNext}
                className="hidden sm:flex absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2.5 rounded-full transition z-20"
                aria-label="Next"
            >
                <ChevronRight size={28} />
            </button>

            {/* Dots */}
            <div className="hidden absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {items.map((_, index) => {
                    const realIndex =
                        active === 0
                            ? length - 1
                            : active === length + 1
                                ? 0
                                : active - 1;
                    return (
                        <button
                            key={index}
                            onClick={() => setActive(index + 1)}
                            className={`h-2 w-8 rounded-full transition-all duration-500 ${index === realIndex ? "bg-white" : "bg-white/40"
                                }`}
                        ></button>
                    );
                })}
            </div>

        </section >
    );
}