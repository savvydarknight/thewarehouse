import React, { useState, useEffect } from "react";
import "../../styles/homePage/whatsNew.css";
import formatTitle from "../../uninests/formats/formatTitle";
import formatPrice from "../../uninests/formats/formatPrice";
import useHorizontalScroll from "../../hooks/useHorizontalScroll";
import { ChevronLeft, ChevronRight } from "lucide-react"; // ✅ icons

export default function WhatsNew() {

    /* Title Rendering */
    const [sectionMeta, setSectionMeta] = useState(null);
    const [products, setProducts] = useState([]);

    const {
        containerRef,
        canScrollPrev,
        canScrollNext,
        scrollByVisibleItems,
        updateButtonStates,
    } = useHorizontalScroll(".item-whats-new");

    useEffect(() => {
        fetch("/backend/productData/whatsNew.json")
            .then((res) => res.json())
            .then((data) => {
                setSectionMeta(data.meta);
                setProducts(data.products || []); // ✅ fallback to []
                setTimeout(updateButtonStates, 50);
            });
    }, [updateButtonStates]);

    return (
        <section className="whats-new py-0 md:mt-5">
            <div className="whatsNewWrapper btn-btn-wrapper scrollbar-parent mx-w md:rounded p-[15px] md:p-[20px] bg-white">
                {/* Title */}
                <h2 className="title text-[21px] sm:text-2xl font-semibold py-2">
                    {sectionMeta ? formatTitle(sectionMeta.sectionTitle) : ""}
                </h2>


                {/* Scrollable Row */}
                <div className="whats-new-cover relative">
                    {/* Prev Button */}
                    <button
                        className="wnBtn wnBtnPrev btn-btn btn-btn-prev absolute z-20 left-0 top-1/2 -translate-y-1/2 p-2 bg-gray-200 hover:bg-gray-300 rounded-full shadow-md disabled:opacity-40"
                        onClick={() => scrollByVisibleItems(-1)}
                        disabled={!canScrollPrev}
                        aria-label="Previous"
                    >
                        <ChevronLeft size={30} />
                    </button>

                    {/* Products */}
                    <ul
                        ref={containerRef}
                        className="whats-new-row scrollbar-row pb-2 md:pb-1 flex flex-row m-auto flex-nowrap space-x-4 overflow-x-auto scroll-smooth"
                    >
                        {products.map((p) => (
                            <li
                                key={p.id}
                                className="item-whats-new flex-shrink-0 m-0 opacity-0 animate-fadeIn"
                            >
                                <a href={p.link} className="block group">
                                    <div className="image-container item-whats-new-img-container relative overflow-hidden h-[220px] w-[220px]">
                                        <img
                                            src={p.img}
                                            alt={formatTitle(p.title)}
                                            title={formatTitle(p.title)}
                                            loading="lazy"
                                            className="lazy-image h-full w-full absolute opacity-1 transition-transform duration-300"
                                        />
                                    </div>
                                </a>
                                <article className="">
                                    <p className="product-new-name">
                                        <a href={p.link}>{formatTitle(p.title)}</a>
                                    </p>
                                    <p className="product-new-price">
                                        {p.price ? formatPrice(p.price) : "Coming soon"}
                                    </p>
                                </article>
                            </li>
                        ))}
                    </ul>

                    {/* Next Button */}
                    <button
                        className="wnBtn btn-btn btn-btn-next wnBtnNext absolute z-20 right-0 top-1/2 -translate-y-1/2 p-2 bg-gray-200 hover:bg-gray-300 rounded-full shadow-md disabled:opacity-40"
                        onClick={() => scrollByVisibleItems(1)}
                        disabled={!canScrollNext}
                        aria-label="Next"
                    >
                        <ChevronRight size={30} />
                    </button>
                </div>
            </div>
        </section>
    );
}
