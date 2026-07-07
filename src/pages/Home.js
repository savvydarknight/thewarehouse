import React, { useState, useEffect } from "react";
import Slider from "../components/homepage/Slider";
import WhatsNew from "../components/homepage/WhatsNew";
import PopularCategories from "../components/homepage/categoriaPopulae";
import TopSurfs from "../components/homepage/topSurfs";
import CategoryBlocks from "../components/homepage/CategoryBlocks";

export default function Home() {
    const [sliderItems, setSliderItems] = useState([]);
    const [whatsNewProducts, setWhatsNewProducts] = useState([]);
    const [popularCategories, setPopularCategories] = useState([]);
    const [topSurfs, setTopSurfs] = useState([]);
    const [categoryBlocks, setCategoryBlocks] = useState([]);

    useEffect(() => {
        fetch("/backend/productData/homeSliderCarousel.json")
            .then((res) => res.json())
            .then((data) => setSliderItems(data));

        fetch("/backend/productData/whatsNew.json")
            .then((res) => res.json())
            .then((data) => {
                setWhatsNewProducts(data);
            })
            .catch(err => console.error("Fetch error:", err));

        fetch("/backend/productData/popularCategories.json")
            .then((res) => res.json())
            .then((data) => {
                setPopularCategories(data);
            })
            .catch(err => console.error("Fetch error:", err));

        fetch("/backend/productData/topSurfs.json")
            .then((res) => res.json())
            .then((data) => {
                setTopSurfs(data);
            })
            .catch(err => console.error("Fetch error:", err));

        fetch("/backend/productData/categoryBlocks.json")
            .then((res) => res.json())
            .then((data) => {
                setCategoryBlocks(data);
            })
            .catch(err => console.error("Fetch error:", err));
    }, []);

    return (
        <main>
            <Slider items={sliderItems} />
            <WhatsNew products={whatsNewProducts} />
            <PopularCategories products={popularCategories} />
            <TopSurfs items={topSurfs} />
            <CategoryBlocks list={categoryBlocks} />
        </main>
    );
}
