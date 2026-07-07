import React from "react";
import { Star } from "lucide-react";
import Rating from "react-rating";

import {
  formatProductLinkAdvanced,
  formatPrice,
  getStockInfo,
} from "../../index";

const ProductCard = ({ product, viewMode = "grid" }) => {
  const formatNumber = (num) => {
    if (!num) return "0";
    if (num >= 1000) {
      return (num / 1000).toFixed(1).replace(/\.0$/, "") + "k";
    }
    return num.toLocaleString();
  };

  // Use getStockInfo instead of getStockCount
  const stockInfo = getStockInfo(product.stock);
  const stockMessage = stockInfo.isLowStock ? stockInfo.displayText : null;

  // List view
  if (viewMode === "list") {
    return (
      <div className="flex gap-2.5 p-2">
        {/* Product Image */}
        <div className="flex-shrink-0">
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-32 h-32 object-cover rounded-lg"
          />
        </div>

        {/* Product Details */}
        <div className="flex-1 min-w-0">
          {/* Name */}
          <h3 className="font-medium text-black hover:underline cursor-pointer">
            {product.title}
          </h3>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-lg text-gray-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Stock Urgency */}
          {stockMessage && (
            <p className="text-red-600 text-sm font-medium mb-2">
              {stockMessage}
            </p>
          )}

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating || 0)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {product.rating?.toFixed(1) || "0.0"} (
              {formatNumber(product.reviewCount || 0)})
            </span>
          </div>

          {/* Brand */}
          <p className="text-sm text-gray-800 cursor-pointer">
            {product.brand}
          </p>

          {/* Sold Count */}
          {product.sold && (
            <p className="text-sm text-gray-600 mb-3">
              {formatNumber(product.sold)} sold
            </p>
          )}
        </div>
      </div>
    );
  }

  // Grid view (default)
  return (
    <div className="bg-white rounded-lg p-1.5 md:p-2">
      {/* Product Image */}
      <div className="mb-1">
        <a href={formatProductLinkAdvanced(product.title)}>
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full aspect-square object-cover rounded-lg"
          />
        </a>
      </div>

      {/* Product Details */}
      <div className="flex flex-col">
        {/* Name */}
        <a
          href={formatProductLinkAdvanced(product.title)}
          className="line-clamp-3 overflow-hidden"
        >
          <span className="font-md text-lg text-[#202124] tracking-tight break-normal leading-normal cursor-pointer ">
            {product.title}
          </span>
        </a>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-2xl font-md text-gray-900 leading-snug md:leading-normal">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-sm text-gray-600 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Brand */}
        <div>
          <span
            className="text-xm text-gray-800 hover:underline w-full line-height-normal line-clamp-1 overflow-hidden"
          >
            {product.brand}
          </span>
        </div>

        {/* Stock Urgency */}
        {stockMessage && (
          <p className="text-red-600 text-xs leading-snug font-medium">
            {stockMessage}
          </p>
        )}

        {/* Rating and Reviews */}
        <div className="flex items-center gap-2">
          <Rating
            initialRating={product.rating || 0}
            readonly
            emptySymbol={<Star className="w-3 h-3 text-gray-400" />}
            fullSymbol={
              <Star className="w-3 h-3 fill-emerald-500 text-emerald-500" />
            }
            fractions={2}
          />
          <span className="text-xs text-gray-600">
            {product.rating?.toFixed(1) || "0.0"} (
            {formatNumber(product.reviewCount || 0)})
          </span>
        </div>

        {/* Sold Count */}
        {product.sold != null && product.sold > 0 && (
          <p className="text-xs text-gray-600">
            {formatNumber(product.sold)} sold
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
