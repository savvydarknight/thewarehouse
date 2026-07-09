import React, { useState, useEffect, useRef, useCallback } from "react";
import { Search, X } from "lucide-react";
import SearchDropdownContainer from "./SearchDropdownContainer";
import { BodyScrollLock, useOverlay } from "../../index";
import "../../styles/homePage/searchBox.css";
import { useNavigate } from "react-router-dom";
import { allProducts } from "../../data/allProducts";

const SearchBar = ({ onSearch }) => {
  const [searchValue, setSearchValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [focused, setFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);

  const inputRef = useRef(null);
  const searchContainerRef = useRef(null);
  const debounceRef = useRef();
  const navigate = useNavigate();

  // Use your existing hooks
  BodyScrollLock(focused);
  useOverlay(focused);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) {
      setRecentSearches(JSON.parse(saved).slice(0, 5));
    }
  }, []);

  // Save to recent searches
  const saveToRecentSearches = useCallback(
    (searchTerm) => {
      if (!searchTerm.trim()) return;

      const updated = [
        searchTerm,
        ...recentSearches.filter((item) => item !== searchTerm),
      ].slice(0, 5);

      setRecentSearches(updated);
      localStorage.setItem("recentSearches", JSON.stringify(updated));
    },
    [recentSearches]
  );

  // Debounced search for premium suggestions
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (searchValue.length > 0) {
      setIsLoading(true);
      debounceRef.current = setTimeout(() => {
        fetchPremiumSuggestions(searchValue);
      }, 250);
    } else {
      setSuggestions([]);
      setIsLoading(false);
    }
  }, [searchValue]);

  const fetchPremiumSuggestions = (query) => {
    try {
      const q = query.trim().toLowerCase();
      const matches = allProducts
        .filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            (p.searchKeywords || []).some((k) => k.toLowerCase().includes(q))
        )
        .slice(0, 6)
        .map((p) => ({ text: p.title, type: "product" }));

      setSuggestions(matches);
    } catch (error) {
      console.error("Premium suggestions error:", error);
      setSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  };

  // FIXED: Handle search submission
  const handleSearch = (searchTerm = searchValue) => {
    const term = searchTerm.trim();
    if (!term) return;

    saveToRecentSearches(term);
    setShowSuggestions(false);
    setFocused(false);

    // Navigate to search results page
    navigate(`/search?q=${encodeURIComponent(term)}`);

    // Call the onSearch prop if provided
    if (onSearch) {
      onSearch(term);
    }

    console.log("🔍 Searching for:", term);
  };

  // FIXED: Handle Enter key press
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    const searchTerm = suggestion.text || suggestion;
    setSearchValue(searchTerm);
    handleSearch(searchTerm);
  };

  const clearSearch = () => {
    setSearchValue("");
    setSuggestions([]);
    inputRef.current?.focus();
  };

  // Click outside handler (using your existing pattern)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!focused) return;

      const isInSearchEcosystem =
        searchContainerRef.current?.contains(event.target) ||
        document
          .querySelector(".search-dropdown-container")
          ?.contains(event.target) ||
        document.querySelector(".premium-suggestions")?.contains(event.target);

      if (!isInSearchEcosystem) {
        setFocused(false);
        setShowSuggestions(false);
        inputRef.current?.blur();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [focused]);

  // ESC key handler (your existing)
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape" && focused) {
        setFocused(false);
        setShowSuggestions(false);
        inputRef.current?.blur();
      }
    };

    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [focused]);

  const displaySuggestions = [
    ...(searchValue.length === 0
      ? recentSearches.map((text) => ({ text, type: "history" }))
      : []),
    ...suggestions,
  ];

  // Determine what to show based on state
  const showPremiumSuggestions =
    focused && showSuggestions && searchValue.length > 0;

  return (
    <div ref={searchContainerRef} className="flex-1 relative md:px-6">
      <div>
        <div className="search-bar-wrapper block flex md:gap-2">
          <div className="flex relative items-center w-full">
            {/* Premium Search Input */}
            <input
              ref={inputRef}
              type="text"
              placeholder="What are you looking for?"
              name="search-no-autofill"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              value={searchValue}
              onFocus={() => {
                setFocused(true);
                setShowSuggestions(true);
              }}
              onBlur={() => {}}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={handleKeyDown} // FIXED: Added Enter key handler
              className={`w-full px-4 py-2.5 text-[17px] md:text-[17px] text-black outline-2 transition-all duration-200 ${
                focused
                  ? "rounded-md outline-[#222] outline-2 outline-[#222]"
                  : "rounded-full focus:rounded-md focus:outline-[#222]"
              }`}
            />

            {/* Clear Button */}
            {searchValue && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute h-12 w-12 right-16 md:right-14 px-1.5 top-1/2 -translate-y-1/2 text-gray-700 hover:text-black-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            {/* Search Button */}
            <button
              type="button"
              onClick={() => handleSearch()}
              className={`absolute flex items-center justify-center right-0 top-1/2 transform -translate-y-1/2 text-gray-700 bg-gray-200 py-3.5 px-5 transition-all duration-200 ${
                focused || document.activeElement === inputRef.current
                  ? "rounded-r-md"
                  : "rounded-r-full"
              } hover:bg-gray-300`}
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Premium Suggestions Dropdown - Shows when typing  and Original Search Dropdown - Shows when empty search*/}
        <div className="relative">
          {showPremiumSuggestions && (
            <div className="absolute left-0 w-full top-full mt-1 bg-white rounded-md shadow-xl z-50 max-h-96 overflow-y-auto premium-suggestions duration-100">
              {isLoading ? (
                <SearchDropdownContainer
                  open={focused && searchValue.length === 0}
                />
              ) : displaySuggestions.length > 0 ? (
                <div className="">
                  {displaySuggestions.map((suggestion, index) => (
                    <button
                      key={`${suggestion.text}-${index}`}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="flex items-center w-full px-4 hover:bg-gray-200 cursor-pointer transition-colors group"
                    >
                      <div className="flex-1 text-left">
                        <div className="py-2 font-medium text-gray-900 text-sm group-hover:text-black-900">
                          {suggestion.text}
                        </div>
                      </div>

                      {suggestion.type === "trending" && (
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full font-medium">
                          Trending
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              ) : (
                <SearchDropdownContainer
                  open={focused && searchValue.length === 0}
                />
              )}
            </div>
          )}

          <SearchDropdownContainer open={focused && searchValue.length === 0} />
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
