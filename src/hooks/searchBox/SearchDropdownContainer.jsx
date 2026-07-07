import { useState, useEffect, useRef } from "react";
import RecentSearches from "./RecentSearches";
import RecentlyViewed from "./RecentlyViewed";

export default function SearchDropdownContainer({ open }) {
  const [searchData, setSearchData] = useState({
    recentSearches: [],
    recentlyViewed: [],
    searchSuggestions: [],
    loading: false,
    hasLoaded: false,
  });

  const hasLoadedRef = useRef(false);
  const dropdownRef = useRef(null);

  // Load data only when dropdown opens for the first time
  useEffect(() => {
    if (open && !hasLoadedRef.current) {
      setSearchData((prev) => ({ ...prev, loading: true }));

      const loadAllData = async () => {
        try {
          // Get FRESH recent searches from localStorage
          const savedSearches = localStorage.getItem("recentSearches");
          const recentSearchesData = savedSearches
            ? JSON.parse(savedSearches)
                .slice(0, 8)
                .map((text) => ({ text, type: "history" }))
            : [];

          // Get trending from premium backend
          const [viewedRes, suggestionsRes] = await Promise.all([
            fetch("/backend/productData/search/recentlyViewedItems.json"),
            fetch("/backend/productData/search/searchSuggestions.json"),
            // fetch("http://localhost:5000/api/search/trending?limit=8"),
          ]);

          const [viewedData] = await Promise.all([
            viewedRes.json(),
            suggestionsRes.json(),
          ]);

          // TEMPORARY: Always use JSON file instead of premium API
          const jsonRes = await fetch(
            "/backend/productData/search/searchSuggestions.json"
          );
          const jsonData = await jsonRes.json();
          const premiumSuggestions =
            jsonData.searchSuggestions?.slice(0, 10) || [];

          setSearchData({
            recentSearches: recentSearchesData,
            recentlyViewed: viewedData.recentlyViewedItems || [],
            searchSuggestions: premiumSuggestions,
            loading: false,
            hasLoaded: true,
          });

          hasLoadedRef.current = true;
        } catch (error) {
          console.error("❌ Premium data failed, using fallback:", error);
          // Fallback to local data
          try {
            const savedSearches = localStorage.getItem("recentSearches");
            const recentSearchesData = savedSearches
              ? JSON.parse(savedSearches)
                  .slice(0, 8)
                  .map((text) => ({ text, type: "history" }))
              : [];

            const [viewedRes, suggestionsRes] = await Promise.all([
              fetch("/backend/productData/search/recentlyViewedItems.json"),
              fetch("/backend/productData/search/searchSuggestions.json"),
            ]);

            const [viewedData, suggestionsData] = await Promise.all([
              viewedRes.json(),
              suggestionsRes.json(),
            ]);

            console.log("🔄 Fallback JSON suggestions:", suggestionsData);

            // Use your JSON data directly
            const searchSuggestionsData =
              suggestionsData.searchSuggestions?.slice(0, 10) || [];

            setSearchData({
              recentSearches: recentSearchesData,
              recentlyViewed: viewedData.recentlyViewedItems || [],
              searchSuggestions: searchSuggestionsData, // Use JSON data directly
              loading: false,
              hasLoaded: true,
            });

            hasLoadedRef.current = true;
          } catch (fallbackError) {
            console.error("❌ Fallback also failed:", fallbackError);
            setSearchData((prev) => ({
              ...prev,
              loading: false,
              hasLoaded: true,
            }));
            hasLoadedRef.current = true;
          }
        }
      };

      loadAllData();
    } else if (open && hasLoadedRef.current) {
      // Already loaded, but refresh recent searches from localStorage
      const savedSearches = localStorage.getItem("recentSearches");
      const recentSearchesData = savedSearches
        ? JSON.parse(savedSearches)
            .slice(0, 8)
            .map((text) => ({ text, type: "history" }))
        : [];

      setSearchData((prev) => ({
        ...prev,
        recentSearches: recentSearchesData,
      }));
    }
  }, [open]);

  // Add this near other useEffects
  useEffect(() => {
    if (!open) {
      // Reset deleted items state when dropdown closes
      // This will trigger a re-render in RecentSearches with fresh data
      console.log("🔄 Dropdown closed - resetting deleted states");
    }
  }, [open]);

  // Dropdown z-index
  useEffect(() => {
    if (dropdownRef.current) {
      if (open) {
        dropdownRef.current.style.zIndex = "50";
      } else {
        dropdownRef.current.style.zIndex = "";
      }
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      ref={dropdownRef}
      className={`absolute left-0 top-full mt-1 w-full bg-white shadow-2xl rounded-md border border-gray-200 overflow-hidden search-dropdown-container max-h-[500px] ${
        open ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
      onMouseDown={(e) => e.preventDefault()}
      data-search-ecosystem="true"
    >
      <div
        className={`h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent transition-all duration-300 origin-top transform ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <RecentSearches
          data={searchData.recentSearches}
          loading={searchData.loading}
        />
        <RecentlyViewed
          data={searchData.recentlyViewed}
          loading={searchData.loading}
        />
      </div>
    </div>
  );
}
