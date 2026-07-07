import React, { useState, useEffect } from "react";
import { AlertCircle, RefreshCw, Search } from "lucide-react";
import ProductCard from "./ProductCard";

const ProductGrid = ({
  products,
  loading,
  viewMode,
  query,
  error: propError,
}) => {
  const [error, setError] = useState(propError);

  useEffect(() => {
    setError(propError);
  }, [propError]);

  const handleRetry = () => {
    window.location.reload();
  };

  const getSearchSuggestions = (query) => {
    const commonMistakes = {
      iphone: ["iPhone", "Apple iPhone", "Smartphone"],
      samsug: ["Samsung", "Samsung Galaxy"],
      nikee: ["Nike", "Nike Shoes", "Athletic Shoes"],
      adidas: ["Adidas", "Adidas Shoes", "Sportswear"],
      sony: ["Sony", "Sony Electronics", "Sony Headphones"],
    };

    const suggestions = commonMistakes[query.toLowerCase()] || [
      query.split(" ")[0],
      `best ${query}`,
      `${query} 2024`,
      `buy ${query}`,
      `${query} near me`,
    ];

    return [...new Set(suggestions)].slice(0, 6);
  };

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <AlertCircle className="w-12 h-12 text-red-500" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Search Failed
        </h3>
        <p className="text-gray-600 max-w-md mb-6">{error}</p>
        <button
          onClick={handleRetry}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </button>
      </div>
    );
  }

  // Empty state with suggestions
  if (!loading && products.length === 0 && query) {
    const suggestions = getSearchSuggestions(query);

    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
        <div className="text-center max-w-2xl w-full">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            No results found for "{query}"
          </h1>
          <p className="text-gray-600 mb-8">
            Try checking your spelling or using more general terms
          </p>

          {/* Search Suggestions */}
          {suggestions.length > 0 && (
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">
                Try these searches instead:
              </h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      (window.location.href = `/search?q=${encodeURIComponent(
                        suggestion
                      )}`)
                    }
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => (window.location.href = "/")}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-medium"
            >
              Continue Shopping
            </button>
            <button
              onClick={handleRetry}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              Search Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Loading state with shimmer
  if (loading && products.length === 0) {
    return (
      <div className="space-y-6">
        {/* Results count skeleton */}
        <div className="flex-1">
          <div className="h-6 bg-gray-300 rounded w-48 animate-pulse" />
        </div>
        {/* Product grid skeleton */}
        <div
          className={`grid gap-3 md:gap-3 ${
            viewMode === "list"
              ? "grid-cols-1"
              : "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          }`}
        >
          {[...Array(12)].map((_, index) => (
            <div
              key={index}
              className={`bg-white border border-gray-300 rounded-lg overflow-hidden animate-pulse ${
                viewMode === "list" ? "flex" : ""
              }`}
            >
              <div
                className={`bg-gray-300 ${
                  viewMode === "list"
                    ? "w-48 h-48 flex-shrink-0"
                    : "aspect-square"
                }`}
              />
              <div className="py-4 px-2 flex-1 w-full">
                <div className="h-5 bg-gray-300 rounded mb-3 w-full" />
                <div className="h-5 bg-gray-300 rounded mb-3 w-full" />
                <div className="h-5 bg-gray-300 rounded mb-3 w-full" />
                <div className="h-3 bg-gray-300 rounded mb-3 w-2/3" />
                <div className="h-3 bg-gray-300 rounded mb-2 w-1/2" />
                <div className="h-3 bg-gray-300 rounded w-20 mt-3 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <p className="text-gray-600 line-clamp-1 overflow-hidden">
            Showing{" "}
            <span className="font-semibold text-gray-900">
              {products.length}
            </span>{" "}
            products
            {query && (
              <>
                {" "}
                for "
                <span className="font-semibold text-gray-900">{query}</span>"
              </>
            )}
          </p>
        </div>
      </div>

      {/* Main Products Grid */}
      <div
        className={`grid ${
          viewMode === "list"
            ? "grid-cols-1"
            : "grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-5"
        }`}
      >
        {products.map((product, index) => (
          <ProductCard
            key={product.id || `product-${index}`}
            product={product}
            viewMode={viewMode}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
