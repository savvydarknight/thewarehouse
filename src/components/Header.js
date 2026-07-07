import React, { } from "react";
import { Menu, ShoppingCart, User } from "lucide-react";
import "../styles/Header.css";
import "../index.css";

import { SearchBar, DeliveryDropdown } from "../index"
export default function Header() {

    return (
        <div className="9vIzE5lBz000F photorealisticRendering" data-header-container>
            {/* 🔝 Top Utility + Promo Strip */}
            <div className="hidden md:block w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white text-sm">
                <div className="mx-w max-w-[1400px] m-auto flex flex-wrap justify-between items-center px-4 py-1.5">
                    {/* Left: Region + Currency */}
                    <div className="flex items-center gap-4">
                        <button className="flex items-center gap-1 hover:underline transition">
                            🌍 <span>Ships to</span> <strong className="font-medium">Kenya</strong>
                        </button>
                        <button className="hover:underline transition">
                            Currency: <strong>USD $</strong>
                        </button>
                    </div>

                    {/* Center: Promo Message */}
                    <div className="hidden md:flex items-center gap-2 text-center">
                        <span className="text-lg animate-pulse">🔥</span>
                        <p className="font-medium">
                            Flash Sale: Up to <strong>70% OFF</strong> today only!
                        </p>
                        <a
                            href="/deals"
                            className="ml-2 font-semibold underline hover:text-yellow-300 transition"
                        >
                            Shop Now →
                        </a>
                    </div>

                    {/* Right: Utility Links */}
                    <div className="flex items-center gap-3 sm:gap-5 text-sm">
                        <a href="/help" className="hover:underline transition">Help</a>
                        <a href="/track" className="hover:underline transition hidden sm:inline">Track Order</a>
                        <a href="/sell" className="hover:underline transition hidden md:inline">Sell with Us</a>
                    </div>
                </div>
            </div>

            {/* 🧭 Main Header */}
            <header className="header top-0 left-0 w-full z-10000 text-white bg-gradient-to-r from-blue-600 to-blue-600" data-header header>
                <div className="mx-w w-full relative px-4 md:px-3 py-5 md:py-4 pb-0">
                    <div className="flex w-full items-center justify-between" >

                        {/* Left Section: Menu + Logo */}
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center">
                                <button className="menu-icon text-white-600">
                                    <Menu className="w-7 h-7" />
                                </button>
                            </div>

                            <div className="logo">
                                <a href="/">
                                    <img
                                        src="/images/logo/cictehroai.png"
                                        alt="CictehroAI Logo"
                                        className="h-7 w-auto"
                                    />
                                </a>
                            </div>
                        </div>
                        {/* Center Section: Search Bar */}
                        <div className="uIbsT0iZaFtn flex-1 hidden md:block"><SearchBar /></div>

                        {/* Right Section: Cart + Account */}
                        <div className="flex items-center space-x-6">
                            <button className="relative text-white-600">
                                <ShoppingCart className="w-6.5 h-6.5" />
                                <span className="absolute -top-4 -right-1 md:-top-4.5 md:-right-0 bg-black px-1.5 py-0 text-md md:text-[14px] text-white rounded-full">
                                    3
                                </span>
                            </button>

                            <button className="text-white-600">
                                <User className="w-7 h-7" />
                            </button>
                        </div>

                    </div>

                    <div className="mt-3 md:hidden block">
                        {/* Center Section: Mobile Search Bar */}
                        <SearchBar />
                    </div>

                </div>

                <div className="block md:hidden mt-3">
                    <DeliveryDropdown />
                </div>

            </header>
        </div>
    );

}
