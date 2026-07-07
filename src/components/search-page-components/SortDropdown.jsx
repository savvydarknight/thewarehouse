import React, { useState } from "react";
import {
  ChevronDown,
  Check,
  ArrowUpDown,
  TrendingUp,
  Star,
  Clock,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

const SortDropdown = ({ sort, onSortChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const sortOptions = [
    { value: "relevance", label: "Relevance", icon: TrendingUp },
    { value: "price_asc", label: "Price: Low to High", icon: ArrowUp },
    { value: "price_desc", label: "Price: High to Low", icon: ArrowDown },
    { value: "newest", label: "Newest Arrivals", icon: Clock },
    { value: "rating", label: "Customer Rating", icon: Star },
    { value: "popular", label: "Most Popular", icon: TrendingUp },
    { value: "name_asc", label: "Name: A to Z", icon: ArrowUp },
    { value: "name_desc", label: "Name: Z to A", icon: ArrowDown },
  ];

  const currentSort =
    sortOptions.find((option) => option.value === sort) || sortOptions[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700 min-w-[150px] justify-between transition-colors"
      >
        <div className="flex items-center gap-2">
          <ArrowUpDown className="w-4 h-4" />
          <span className="flex items-center gap-1.5">
            <div className="hidden md:block">Sort: </div>
            <div>{currentSort.label}</div>
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-1 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-50 py-2">
            {sortOptions.map((option) => {
              const IconComponent = option.icon;
              return (
                <button
                  key={option.value}
                  onClick={() => {
                    onSortChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`flex items-center gap-3 w-full px-4 py-2 text-sm hover:bg-blue-50 transition-colors duration-100 ${
                    sort === option.value
                      ? "text-black bg-blue-50 border-r-2 border-blue-600"
                      : "text-gray-900"
                  }`}
                >
                  <IconComponent className="w-4 h-4 hidden" />
                  <span className="flex-1 text-left">{option.label}</span>
                  {sort === option.value && (
                    <Check className="w-4 h-4 hidden" />
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default SortDropdown;
