import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Grid,
  List,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import SearchFilters from "../components/search-page-components/SearchFilters";
import ProductGrid from "../components/search-page-components/ProductGrid";
import SortDropdown from "../components/search-page-components/SortDropdown";
import { allProducts } from "../data/allProducts";

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const query = searchParams.get("q") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalResults, setTotalResults] = useState(0);
  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "",
    price_min: searchParams.get("price_min") || "",
    price_max: searchParams.get("price_max") || "",
    rating: searchParams.get("rating") || "",
    brand: searchParams.get("brand") || "",
  });
  const [sort, setSort] = useState(searchParams.get("sort") || "relevance");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: parseInt(searchParams.get("page")) || 1,
    limit: 25,
    total: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false,
  });

  // Search/filter/sort the in-repo product data (temporary stand-in for a backend API)
  const fetchSearchResults = (page = 1, append = false) => {
    if (!query) return;

    setLoading(true);
    setError(null);

    try {
      const q = query.trim().toLowerCase();
      const terms = q.split(/\s+/).filter(Boolean);

      let results = allProducts.filter((p) => {
        const haystack = [
          p.title,
          p.brand,
          p.category,
          p.description,
          ...(p.tags || []),
          ...(p.searchKeywords || []),
        ]
          .join(" ")
          .toLowerCase();
        return terms.every((term) => haystack.includes(term));
      });

      if (filters.category) {
        results = results.filter((p) => p.category === filters.category);
      }
      if (filters.brand) {
        results = results.filter((p) => p.brand === filters.brand);
      }
      if (filters.price_min) {
        results = results.filter((p) => p.price >= Number(filters.price_min));
      }
      if (filters.price_max) {
        results = results.filter((p) => p.price <= Number(filters.price_max));
      }
      if (filters.rating) {
        results = results.filter((p) => (p.rating || 0) >= Number(filters.rating));
      }

      switch (sort) {
        case "price_asc":
          results.sort((a, b) => a.price - b.price);
          break;
        case "price_desc":
          results.sort((a, b) => b.price - a.price);
          break;
        case "rating":
          results.sort((a, b) => (b.rating || 0) - (a.rating || 0));
          break;
        case "popular":
          results.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
          break;
        case "name_asc":
          results.sort((a, b) => a.title.localeCompare(b.title));
          break;
        case "name_desc":
          results.sort((a, b) => b.title.localeCompare(a.title));
          break;
        case "newest":
        default:
          break; // relevance/newest: keep match order
      }

      const limit = pagination.limit;
      const total = results.length;
      const totalPages = Math.ceil(total / limit) || 0;
      const pageResults = results.slice((page - 1) * limit, page * limit);

      if (append) {
        setProducts((prev) => [...prev, ...pageResults]);
      } else {
        setProducts(pageResults);
      }

      setTotalResults(total);
      setPagination((prev) => ({
        ...prev,
        page,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      }));
    } catch (error) {
      console.error("Search results error:", error);
      setError(error.message);
      if (!append) {
        setProducts([]);
        setTotalResults(0);
        setPagination((prev) => ({
          ...prev,
          totalPages: 0,
          hasNext: false,
          hasPrev: false,
        }));
      }
    } finally {
      setLoading(false);
    }
  };


  // Initial load and when query/filters/sort change
  useEffect(() => {
    fetchSearchResults(pagination.page, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, filters, sort]);

  // Update URL when filters or page change
  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (sort !== "relevance") params.set("sort", sort);
    if (pagination.page > 1) params.set("page", pagination.page.toString());

    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });

    navigate(`/search?${params.toString()}`, { replace: true });
  }, [query, filters, sort, pagination.page, navigate]);

  // Pagination handlers
  const goToPage = (page) => {
    if (page < 1 || page > pagination.totalPages || page === pagination.page)
      return;
    fetchSearchResults(page, false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToNextPage = () => {
    if (pagination.hasNext) {
      goToPage(pagination.page + 1);
    }
  };

  const goToPrevPage = () => {
    if (pagination.hasPrev) {
      goToPage(pagination.page - 1);
    }
  };

  // Generate page numbers for pagination
  const generatePageNumbers = () => {
    const currentPage = pagination.page;
    const totalPages = pagination.totalPages;
    const delta = 2; // Number of pages to show on each side of current page
    const pages = [];

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 || // First page
        i === totalPages || // Last page
        (i >= currentPage - delta && i <= currentPage + delta) // Pages around current
      ) {
        pages.push(i);
      } else if (
        (i === currentPage - delta - 1 && currentPage - delta > 2) ||
        (i === currentPage + delta + 1 && currentPage + delta < totalPages - 1)
      ) {
        pages.push("...");
      }
    }

    return pages;
  };

  // Pagination Component
  const Pagination = () => {
    if (pagination.totalPages <= 1 || loading) return null;

    const pageNumbers = generatePageNumbers();

    return (
      <div className="flex items-center justify-center space-x-1 mt-6">
        {/* Previous Button */}
        <button
          onClick={goToPrevPage}
          disabled={!pagination.hasPrev}
          className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            pagination.hasPrev
              ? "text-gray-700 hover:bg-gray-100 border border-gray-300"
              : "text-gray-400 cursor-not-allowed border border-gray-200"
          }`}
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Previous
        </button>

        {/* Page Numbers */}
        <div className="flex items-center space-x-1">
          {pageNumbers.map((page, index) =>
            page === "..." ? (
              <span
                key={`ellipsis-${index}`}
                className="px-3 py-2 text-gray-500"
              >
                ...
              </span>
            ) : (
              <button
                key={page}
                onClick={() => goToPage(page)}
                className={`min-w-[40px] px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  page === pagination.page
                    ? "bg-blue-600 text-white border border-blue-600"
                    : "text-gray-700 hover:bg-gray-100 border border-gray-300"
                }`}
              >
                {page}
              </button>
            )
          )}
        </div>

        {/* Next Button */}
        <button
          onClick={goToNextPage}
          disabled={!pagination.hasNext}
          className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            pagination.hasNext
              ? "text-gray-700 hover:bg-gray-100 border border-gray-300"
              : "text-gray-400 cursor-not-allowed border border-gray-200"
          }`}
        >
          Next
          <ChevronRight className="w-4 h-4 ml-1" />
        </button>
      </div>
    );
  };

  // Pagination Info Component
  const PaginationInfo = () => {
    if (pagination.totalPages <= 1) return null;

    const startItem = (pagination.page - 1) * pagination.limit + 1;
    const endItem = Math.min(pagination.page * pagination.limit, totalResults);

    return (
      <div className="text-center text-sm text-gray-600 mb-2 mt-8">
        Showing {startItem}-{endItem} of {totalResults.toLocaleString()}{" "}
        products
        {pagination.totalPages > 1 &&
          ` • Page ${pagination.page} of ${pagination.totalPages}`}
      </div>
    );
  };

  // Pagination Shimmer Placeholder
  const PaginationShimmer = () => (
    <div className="flex items-center justify-center space-x-1 mt-8 animate-pulse">
      <div className="w-20 h-9 bg-gray-300 rounded-lg"></div>
      <div className="flex space-x-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-9 h-9 bg-gray-300 rounded-lg"></div>
        ))}
      </div>
      <div className="w-16 h-9 bg-gray-300 rounded-lg"></div>
    </div>
  );

  if (!query) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Search for products
          </h1>
          <p className="text-gray-600">Enter a search term to find products</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="mx-w mx-auto px-2 sm:px-3 lg:px-3">
          <div className="py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold text-gray-900 hidden">
                  Search Results for "{query}"
                </h1>
                <p className="text-gray-600 mt-1">
                  {loading
                    ? "Searching..."
                    : error
                    ? "Search failed"
                    : `${totalResults.toLocaleString()} results found`}
                </p>
              </div>

              <div className="flex items-center gap-4">
                {/* View Toggle */}
                <div className="hidden sm:flex border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 ${
                      viewMode === "grid"
                        ? "bg-gray-100 text-gray-900"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 ${
                      viewMode === "list"
                        ? "bg-gray-100 text-gray-900"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

                {/* Sort Dropdown */}
                <SortDropdown sort={sort} onSortChange={setSort} />

                {/* Mobile Filter Toggle */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <SlidersHorizontal className="w-4 h-4 hidden" />
                  Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-w mx-auto px-2 sm:px-3 lg:px-3 py-6">
        <div className="flex gap-6">
          {/* Filters Sidebar */}
          <div
            className={`lg:block ${
              showFilters
                ? "block fixed inset-0 z-50 bg-white p-4 overflow-auto"
                : "hidden"
            }`}
          >
            <div className="lg:w-64 lg:sticky lg:top-24">
              <SearchFilters
                filters={filters}
                onFiltersChange={setFilters}
                onClose={() => setShowFilters(false)}
                searchQuery={query}
                products={products}
              />
            </div>
          </div>

          {/* Results */}
          <div className="flex-1">
            <ProductGrid
              products={products}
              loading={loading}
              viewMode={viewMode}
              query={query}
              error={error}
            />

            {/* Pagination Info */}
            {!loading && <PaginationInfo />}

            {/* Pagination */}
            {loading ? <PaginationShimmer /> : <Pagination />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
