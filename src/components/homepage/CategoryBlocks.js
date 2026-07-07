import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { ChevronLeft, ChevronRight } from "lucide-react";
import formatTitle from "../../uninests/formats/formatTitle";
import "../../styles/homePage/categoryBlocks.css";

//  Import the hook
import useHorizontalScroll from "../../hooks/useHorizontalScroll";

export default function CategoryBlocks() {
    const [blocks, setBlocks] = useState([]);

    useEffect(() => {
        fetch("/backend/productData/categoryBlocks.json")
            .then((res) => res.json())
            .then((data) => setBlocks(data.sections || [])); // 🔥 updated
    }, []);


    return (
        <section className="category-blocks space-y-6 md:mt-5">
            {blocks.map((block) => (
                <CategoryBlock key={block.id} block={block} />
            ))}
        </section>
    );
}

/* ✅ Single Category Block */
function CategoryBlock({ block }) {
    const {
        containerRef: rowRef,
        canScrollPrev,
        canScrollNext,
        scrollByVisibleItems,
    } = useHorizontalScroll(".catRowItem");

    return (
        <div className="catBlockWrapper scrollbar-parent btn-btn-wrapper mx-w md:rounded bg-white px-4">
            <div className="md:py-5">

                {/* Title */}
                <div className="catBlockHeader flex justify-between items-center mb-2">
                    <h2 className="title text-[21px] sm:text-2xl font-semibold text-gray-800">
                        {formatTitle(block.sectionTitle)}
                    </h2>
                    {block.viewMoreLink && (
                        <a
                            href={block.viewMoreLink}
                            className="text-sm sm:text-base font-medium hover:underline"
                        >
                            View all
                        </a>
                    )}
                </div>

                {/* Content */}
                <div className="relative">
                    {/* Prev Button */}
                    <button
                        onClick={() => scrollByVisibleItems(-1)}
                        disabled={!canScrollPrev}
                        className="catBtn btn-btn btn-btn-prev absolute left-0 top-1/2 -translate-y-1/2 p-2 bg-gray-200 hover:bg-gray-300 rounded-full shadow disabled:opacity-40"
                        aria-label="Previous"
                    >
                        <ChevronLeft size={30} />
                    </button>

                    {/* Scroll Row */}
                    <div
                        ref={rowRef}
                        className="catRow scrollbar-row flex gap-4 overflow-x-auto scroll-smooth pb-2.5 md:pb-3"
                    >
                        {block.items.map((item) => (
                            <a
                                key={item.id}
                                href={item.link}
                                className="catRowItem cursor-pointer flex-shrink-0 w-[200px] group"
                            >
                                <div className="imgBox w-full h-[200px] border border-gray-200 rounded-[4px] overflow-hidden bg-gray-50">
                                    <img
                                        src={item.img}
                                        alt={formatTitle(item.title)}
                                        loading="lazy"
                                        className="w-full h-full object-contain transition-transform duration-300"
                                    />
                                </div>
                                <p className="mt-1 text-sm sm:text-base text-black font-small">
                                    {formatTitle(item.title)}
                                </p>
                            </a>
                        ))}
                    </div>

                    {/* Next Button */}
                    <button
                        onClick={() => scrollByVisibleItems(1)}
                        disabled={!canScrollNext}
                        className="catBtn btn-btn btn-btn-next absolute right-0 top-1/2 -translate-y-1/2 p-2 bg-gray-200 hover:bg-gray-300 rounded-full shadow disabled:opacity-40"
                        aria-label="Next"
                    >
                        <ChevronRight size={30} />
                    </button>
                </div>
            </div>
        </div>
    );
}

CategoryBlock.propTypes = {
    block: PropTypes.shape({
        id: PropTypes.number,
        sectionTitle: PropTypes.string,
        viewMoreLink: PropTypes.string,
        items: PropTypes.arrayOf(
            PropTypes.shape({
                id: PropTypes.number,
                title: PropTypes.string,
                img: PropTypes.string,
                link: PropTypes.string,
            })
        ),
    }).isRequired,
};