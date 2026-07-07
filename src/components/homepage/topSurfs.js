import React, { useEffect, useState } from "react";
import "../../styles/homePage/topSurfs.css";
import formatTitle from "../../uninests/formats/formatTitle";

export default function TopSurfs() {
    const [sectionMeta, setSectionMeta] = useState(null);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetch("/backend/productData/topSurfs.json")
            .then((res) => res.json())
            .then((data) => {
                setSectionMeta(data.sectionTitle);
                setCategories(data.categories || []);
            });
    }, []);

    return (
        <section className="top-surfs w-full py-0 md:mt-5">
            <div className="category-two-cover mx-w padding-lg md:rounded pt-6 pb-10 px-4 bg-white overflow-x-hidden">
                {/* Title */}
                <h2 className="title text-[21px] sm:text-2xl font-semibold mb-6">
                    {sectionMeta ? formatTitle(sectionMeta) : ""}
                </h2>

                {/* Grid */}
                <div className="ts-cont grid grid-cols-3 px-0 w-full sm:flex overflow-x-auto sm:scrollbar-row sm:pb-4 sm:px-0 sm:pl-4">
                    {categories.map((c) => (
                        <div key={c.id}>
                            <div className="">
                                <section className="ts-wrapper group flex flex-col items-center text-center sm:flex-shrink-0 sm:w-40 md:w-48 lg:w-56">
                                    <div>
                                        <div className="ts-01 w-[12rem] h-[12rem] sm:w-36 sm:h-36 md:w-40 md:h-40 lg:w-44 lg:h-44 rounded-full cursor-pointer overflow-hidden border bg-gray-100 shadow-sm">
                                            <img
                                                src={c.img}
                                                alt={formatTitle(c.title)}
                                                loading="lazy"
                                                className="flex-shrink-0 w-full h-full object-cover transition-none duration-300"
                                            />
                                        </div>
                                        <p className="ts-02 mt-2 relative text-sm sm:text-base cursor-pointer font-medium text-gray-700 group-hover:text-black">
                                            {formatTitle(c.title)}
                                        </p>
                                    </div>
                                </section>
                                <div /> {/* This is the extra div you wanted */}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
