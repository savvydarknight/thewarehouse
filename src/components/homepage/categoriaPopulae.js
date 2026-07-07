import React, { useEffect, useState } from "react";
import "../../styles/homePage/categoriaPopulae.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import formatTitle from "../../uninests/formats/formatTitle";
import useHorizontalScroll from "../../hooks/useHorizontalScroll";

export default function CategoriaPopulae() {

    const [sectionMeta, setSectionMeta] = useState(null);
    const [categories, setCategories] = useState([]);

    const {
        containerRef,
        canScrollPrev,
        canScrollNext,
        scrollByVisibleItems,
        updateButtonStates, // ✅
    } = useHorizontalScroll(".popular-categories-item");

    useEffect(() => {
        fetch("/backend/productData/popularCategories.json") // ✅ JSON for categories
            .then((res) => res.json())
            .then((data) => {
                setSectionMeta(data.meta);
                setCategories(data.sections || []);
                setTimeout(updateButtonStates, 50); // ✅ refresh buttons
            });
    }, [updateButtonStates]);

    return (
        <section className="popular-categories py-0 md:mt-5">
            <div className="shopOnPopularCategoriesWrapper mx-w md:rounded px-[15px] md:p-[20px] bg-white">
                {/* Title */}
                <h2 className="title text-[21px] sm:text-2xl font-semibold py-2">
                    {sectionMeta ? formatTitle(sectionMeta.sectionTitle) : ""}
                </h2>

                {/* Scrollable row */}
                <div className="shop-on-popular-categories-cover scrollbar-parent pb-0 btn-btn-wrapper relative">
                    {/* Prev */}
                    <button
                        onClick={() => scrollByVisibleItems(-1)}
                        disabled={!canScrollPrev}
                        className="pCBtn btn-btn btn-btn-prev z-20 absolute left-0 top-1/2 -translate-y-1/2 p-2 bg-gray-200 hover:bg-gray-300 rounded-full shadow-md disabled:opacity-40"
                        aria-label="Previous"
                    >
                        <ChevronLeft size={30} />
                    </button>

                    {/* Categories */}
                    <ul
                        ref={containerRef}
                        className="popular-categories-row scrollbar-row flex flex-column space-x-4 overflow-x-auto overflow-y-hidden scroll-smooth pb-2 md:pb-2"
                    >
                        {categories.map((cat) => (
                            <li
                                key={cat.id}
                                className="popular-categories-item flex flex-shrink-0 max-w-[215px] w-full opacity-0 animate-fadeIn text-left"
                            >
                                <a href={cat.link} className="block group">
                                    <div className="image-container shop-on-popular-categories-img-container w-full h-[215px]">
                                        <img
                                            src={cat.img}
                                            alt={formatTitle(cat.title)}
                                            title={""}
                                            loading="lazy"
                                            className="lazy-image transition-transform duration-300"
                                        />
                                    </div>
                                    <p className="m-0">{formatTitle(cat.title)}</p>
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Next */}
                    <button
                        onClick={() => scrollByVisibleItems(1)}
                        disabled={!canScrollNext}
                        className="pCBtn btn-btn btn-btn-next z-20 absolute right-0 top-1/2 -translate-y-1/2 p-2 bg-gray-200 hover:bg-gray-300 rounded-full shadow-md disabled:opacity-40"
                        aria-label="Next"
                    >
                        <ChevronRight size={30} />
                    </button>
                </div>
            </div>
        </section>
    );
}
