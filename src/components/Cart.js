import React from "react";
import { Link } from "react-router-dom";

export default function Cart({ cart, removeFromCart }) {
    return (
        <div>
            <h1 className="text-2xl mb-4">Your Cart</h1>
            {cart.length === 0 ? (
                <p>Your cart is empty!</p>
            ) : (
                cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center p-2 border-b">
                        <span>{item.name}</span>
                        <span>${item.price}</span>
                        <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-600"
                        >
                            Remove
                        </button>
                    </div>
                ))
            )}
            {cart.length > 0 && (
                <Link to="/checkout" className="mt-4 inline-block bg-green-600 text-white px-4 py-2 rounded">
                    Checkout
                </Link>
            )}
        </div>
    );
}
