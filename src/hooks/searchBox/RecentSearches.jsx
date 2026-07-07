import React, { useState, useEffect } from "react";
import ShimmerPlaceholder from "../ShimmerPlaceholder";
import { Clock, X } from "lucide-react";

export default function RecentSearches({ data = [], loading = false }) {
  const [recentSearches, setRecentSearches] = useState(data);
  const [deletedSearches, setDeletedSearches] = useState([]);
  const [deletedItems, setDeletedItems] = useState({});

  // Load deleted searches from localStorage on component mount
  React.useEffect(() => {
    const savedDeleted = localStorage.getItem("deletedSearches");
    if (savedDeleted) {
      setDeletedSearches(JSON.parse(savedDeleted));
    }
  }, []);

  // Update recentSearches when data prop changes
  useEffect(() => {
    setRecentSearches(data);
  }, [data]);

  // Reset deleted items when new data loads
  useEffect(() => {
    setDeletedItems({});
  }, [data]);

  const handleDeleteSearch = (searchTerm, index) => {
    // Mark as deleted immediately
    setDeletedItems((prev) => ({ ...prev, [index]: true }));

    // Update localStorage immediately
    const currentRecent = JSON.parse(
      localStorage.getItem("recentSearches") || "[]"
    );
    const updatedRecent = currentRecent.filter((item) => item !== searchTerm);
    localStorage.setItem("recentSearches", JSON.stringify(updatedRecent));

    const updatedDeleted = [...deletedSearches, searchTerm];
    setDeletedSearches(updatedDeleted);
    localStorage.setItem("deletedSearches", JSON.stringify(updatedDeleted));
  };

  const handleSearchClick = (searchTerm) => {
    // Navigate to search results
    window.location.href = `/search?q=${encodeURIComponent(searchTerm)}`;
  };

  // Hide entire section if no recent searches
  if (!loading && recentSearches.length === 0) {
    return null;
  }

  return (
    <div className="">
      {loading ? (
        <div className="flex flex-col">
          {[...Array(Math.max(3, Math.min(8, recentSearches.length || 4)))].map(
            (_, i) => (
              <div
                key={i}
                className="flex items-center justify-between px-3 py-3"
              >
                <div className="flex items-center gap-3 flex-1">
                  <ShimmerPlaceholder
                    variant="rect"
                    className="w-4 h-4 rounded flex-shrink-0"
                  />
                  <ShimmerPlaceholder
                    variant="rect"
                    className="flex-1 h-4 rounded"
                  />
                </div>
                <ShimmerPlaceholder
                  variant="rect"
                  className="w-4 h-4 rounded flex-shrink-0"
                />
              </div>
            )
          )}
        </div>
      ) : (
        <div className="flex flex-col">
          {recentSearches.map((term, i) => (
            <div
              key={i}
              className={`flex items-center justify-between px-3 transition-all duration-100 ${
                deletedItems[i]
                  ? "bg-gray-50 text-gray-400"
                  : "hover:bg-gray-200 group"
              }`}
            >
              <button
                onClick={() =>
                  !deletedItems[i] && handleSearchClick(term.text || term.query)
                }
                className={`flex items-center gap-3 flex-1 py-1.5 text-left transition-colors ${
                  deletedItems[i]
                    ? "cursor-default"
                    : "group-hover:text-blue-600"
                }`}
                disabled={deletedItems[i]}
              >
                <Clock className="w-4 h-4 text-gray-500 flex-shrink-0" />
                <span
                  className={`text-md ${
                    deletedItems[i]
                      ? "text-gray-400 line-through"
                      : "text-gray-700 " /* group-hover:underline */
                  }`}
                >
                  {deletedItems[i] ? "deleted" : term.text || term.query}
                </span>
              </button>

              {!deletedItems[i] && (
                <button
                  onClick={() => handleDeleteSearch(term.text || term.query, i)}
                  className="p-1 text-gray-500 opacity-0 group-hover:opacity-100 flex-shrink-0 transition-opacity"
                  title="Remove from recent searches"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
