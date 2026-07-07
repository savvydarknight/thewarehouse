import React from "react";
import { Link } from "react-router-dom";

export default function Header({ cartCount }) {
    return (
        <header className="flex justify-between items-center p-4 bg-gray-900 text-white">
            <Link to="/" className="text-xl font-bold">MyStore 🛒</Link>
            <nav className="space-x-4">
                <Link to="/">Home</Link>
                <Link to="/cart">Cart ({cartCount})</Link>
            </nav>
        </header>
    );
}
