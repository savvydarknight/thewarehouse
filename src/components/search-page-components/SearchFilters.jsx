import React, { useState, useEffect } from "react";
import {
  X,
  Star,
  DollarSign,
  Tag,
  Filter,
  ChevronDown,
  Search,
} from "lucide-react";

const SearchFilters = ({
  filters,
  onFiltersChange,
  onClose,
  searchQuery = "",
  products = [],
}) => {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [localFilters, setLocalFilters] = useState(filters);
  const [priceTimeout, setPriceTimeout] = useState(null);
  const [priceRange, setPriceRange] = useState({
    min: filters.price_min || "",
    max: filters.price_max || "",
  });
  const [priceError, setPriceError] = useState("");
  const [filterStats, setFilterStats] = useState({});
  const [categorySearch, setCategorySearch] = useState("");
  const [brandSearch, setBrandSearch] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);

  const ratings = [4, 3, 2, 1];
  const [openSections, setOpenSections] = useState({
    price: true,
    rating: true,
    categories: true,
    brands: true,
  });

  // Extract dynamic categories and brands from current products
  useEffect(() => {
    if (!products || products.length === 0) {
      setCategories([]);
      setBrands([]);
      setFilterStats({});
      setMinPrice(0);
      setMaxPrice(1000);
      return;
    }

    // Calculate min and max prices from current products
    const prices = products.map((p) => p.price).filter((price) => price > 0);
    const currentMinPrice = Math.min(...prices);
    const currentMaxPrice = Math.max(...prices);

    setMinPrice(Math.floor(currentMinPrice));
    setMaxPrice(Math.ceil(currentMaxPrice));

    // Extract unique categories from current products
    const uniqueCategories = [...new Set(products.map((p) => p.category))]
      .filter(Boolean)
      .map((category) => ({ name: category }));

    // Extract unique brands from current products
    const uniqueBrands = [...new Set(products.map((p) => p.brand))]
      .filter(Boolean)
      .map((brand) => ({ name: brand }));

    setCategories(uniqueCategories);
    setBrands(uniqueBrands);

    // Calculate filter stats based on current products
    const stats = {};

    // FIXED: Rating counts - count products with EXACT rating floor
    ratings.forEach((rating) => {
      const count = products.filter(
        (p) => Math.floor(p.rating || 0) === rating
      ).length;
      stats[`rating_${rating}`] = count;
    });

    // Category counts
    uniqueCategories.forEach((category) => {
      const count = products.filter((p) => p.category === category.name).length;
      stats[`category_${category.name}`] = count;
    });

    // Brand counts
    uniqueBrands.forEach((brand) => {
      const count = products.filter((p) => p.brand === brand.name).length;
      stats[`brand_${brand.name}`] = count;
    });

    setFilterStats(stats);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products]);

  // FIXED: Separate useEffect for localFilters sync
  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  // FIXED: Stable input handlers that don't cause re-renders
  const handlePriceInputChange = (field, value) => {
    setPriceRange((prev) => ({ ...prev, [field]: value }));
  };

  const handleCategorySearchChange = (value) => {
    setCategorySearch(value);
  };

  const handleBrandSearchChange = (value) => {
    setBrandSearch(value);
  };

  // Enhanced Filter Chips with counts
  const FilterChips = () => {
    const activeFilters = Object.entries(filters).filter(
      ([key, value]) =>
        value && value !== "" && !["price_min", "price_max"].includes(key)
    );

    const removeFilter = (filterKey, filterValue = null) => {
      if (
        filterKey === "rating" ||
        filterKey === "category" ||
        filterKey === "brand"
      ) {
        // For multi-select filters, remove specific value
        const currentValues = Array.isArray(localFilters[filterKey])
          ? localFilters[filterKey]
          : [];
        const updatedValues = currentValues.filter(
          (val) => val !== filterValue
        );

        const updatedFilters = {
          ...localFilters,
          [filterKey]: updatedValues.length > 0 ? updatedValues : "",
        };
        setLocalFilters(updatedFilters);
        onFiltersChange(updatedFilters);
      } else {
        const updatedFilters = { ...localFilters, [filterKey]: "" };
        setLocalFilters(updatedFilters);
        onFiltersChange(updatedFilters);
      }
    };

    const removePriceFilter = () => {
      const updatedFilters = { ...localFilters, price_min: "", price_max: "" };
      setLocalFilters(updatedFilters);
      setPriceRange({ min: "", max: "" });
      onFiltersChange(updatedFilters);
    };

    if (
      activeFilters.length === 0 &&
      !filters.price_min &&
      !filters.price_max
    ) {
      return null;
    }

    return (
      <div className="mb-4">
        <div className="flex flex-wrap gap-1">
          {/* Render chips for multi-select filters */}
          {localFilters.rating &&
            Array.isArray(localFilters.rating) &&
            localFilters.rating.map((rating) => (
              <span
                key={rating}
                className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-sm rounded-full font-medium"
              >
                Rating: {rating}+ Stars
                <button
                  onClick={() => removeFilter("rating", rating)}
                  className="ml-1 hover:text-blue-900 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}

          {localFilters.category &&
            Array.isArray(localFilters.category) &&
            localFilters.category.map((category) => (
              <span
                key={category}
                className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-sm rounded-full font-medium"
              >
                Category: {category}
                <button
                  onClick={() => removeFilter("category", category)}
                  className="ml-1 hover:text-blue-900 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}

          {localFilters.brand &&
            Array.isArray(localFilters.brand) &&
            localFilters.brand.map((brand) => (
              <span
                key={brand}
                className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-sm rounded-full font-medium"
              >
                Brand: {brand}
                <button
                  onClick={() => removeFilter("brand", brand)}
                  className="ml-1 hover:text-blue-900 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}

          {filters.price_min && filters.price_max && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full font-medium">
              Price: ${filters.price_min} - ${filters.price_max}
              <button
                onClick={removePriceFilter}
                className="ml-1 hover:text-green-900 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      </div>
    );
  };

  // Enhanced Collapsible Section with counts
  const CollapsibleSection = ({
    title,
    icon: Icon,
    children,
    sectionKey,
    count,
    showSearch = false,
    hasOverflow = false,
  }) => {
    const isOpen = openSections[sectionKey];

    return (
      <div className="border-b border-gray-200 last:border-b-0 pb-4 last:pb-0">
        <button
          onClick={() =>
            setOpenSections((prev) => ({
              ...prev,
              [sectionKey]: !prev[sectionKey],
            }))
          }
          className="flex items-center justify-between w-full text-left font-medium text-gray-900 hover:text-gray-700 group"
        >
          <div className="flex items-center gap-2">
            <Icon className="w-4 h-4 text-gray-800 group-hover:text-gray-700 hidden" />
            <span className="text-gray-800 font-bold">{title}</span>
            {count !== undefined && (
              <span className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full min-w-[20px] text-center">
                {count}
              </span>
            )}
          </div>
          <ChevronDown
            className={`w-4 h-4 text-gray-400 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
        <div className={`mt-3 ${isOpen ? "block" : "hidden"}`}>
          {showSearch && hasOverflow && (
            <div className="relative mb-3">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={`Search ${title.toLowerCase()}...`}
                value={
                  sectionKey === "categories" ? categorySearch : brandSearch
                }
                onChange={(e) =>
                  sectionKey === "categories"
                    ? handleCategorySearchChange(e.target.value)
                    : handleBrandSearchChange(e.target.value)
                }
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          )}
          {children}
        </div>
      </div>
    );
  };

  // FIXED: Multi-select handlers
  const handleRatingToggle = (rating) => {
    const currentRatings = Array.isArray(localFilters.rating)
      ? localFilters.rating
      : [];
    const updatedRatings = currentRatings.includes(rating)
      ? currentRatings.filter((r) => r !== rating)
      : [...currentRatings, rating];

    setLocalFilters((prev) => ({ ...prev, rating: updatedRatings }));
  };

  const handleCategoryToggle = (category) => {
    const currentCategories = Array.isArray(localFilters.category)
      ? localFilters.category
      : [];
    const updatedCategories = currentCategories.includes(category)
      ? currentCategories.filter((c) => c !== category)
      : [...currentCategories, category];

    setLocalFilters((prev) => ({ ...prev, category: updatedCategories }));
  };

  const handleBrandToggle = (brand) => {
    const currentBrands = Array.isArray(localFilters.brand)
      ? localFilters.brand
      : [];
    const updatedBrands = currentBrands.includes(brand)
      ? currentBrands.filter((b) => b !== brand)
      : [...currentBrands, brand];

    setLocalFilters((prev) => ({ ...prev, brand: updatedBrands }));
  };

  // Filter categories and brands based on search
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(categorySearch.toLowerCase())
  );

  const filteredBrands = brands.filter((brand) =>
    brand.name.toLowerCase().includes(brandSearch.toLowerCase())
  );

  // Check if sections have enough items to show search
  const showCategorySearch = categories.length > 8;
  const showBrandSearch = brands.length > 8;

  const applyFilters = () => {
    onFiltersChange(localFilters);
    if (onClose) onClose();
  };

  const clearFilters = () => {
    const cleared = {
      category: "",
      price_min: "",
      price_max: "",
      rating: "",
      brand: "",
    };
    setLocalFilters(cleared);
    setPriceRange({ min: "", max: "" });
    setPriceError("");
    setCategorySearch("");
    setBrandSearch("");
    onFiltersChange(cleared);
  };

  const validatePriceRange = (min, max) => {
    if (min && max && parseFloat(min) > parseFloat(max)) {
      return {
        isValid: false,
        error: "Min price cannot be greater than max price",
      };
    }
    if (min && parseFloat(min) < 0) {
      return { isValid: false, error: "Price cannot be negative" };
    }
    if (max && parseFloat(max) < 0) {
      return { isValid: false, error: "Price cannot be negative" };
    }
    return { isValid: true };
  };

  // FIXED: Stable price update with debounce
  const updatePriceRange = (field, value) => {
    const updated = { ...priceRange, [field]: value };
    setPriceRange(updated);

    if (priceTimeout) clearTimeout(priceTimeout);

    const newTimeout = setTimeout(() => {
      const validation = validatePriceRange(
        field === "min" ? value : priceRange.min,
        field === "max" ? value : priceRange.max
      );

      if (validation.isValid) {
        setPriceError("");
        setLocalFilters((prev) => ({
          ...prev,
          price_min: updated.min,
          price_max: updated.max,
        }));
      } else {
        setPriceError(validation.error);
      }
    }, 500);

    setPriceTimeout(newTimeout);
  };

  const hasActiveFilters = Object.values(filters).some(
    (value) => value && (Array.isArray(value) ? value.length > 0 : value !== "")
  );

  return (
    <div className="h-fit lg:sticky lg:top-24">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
            <p className="text-sm text-gray-500">Refine your search results</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-gray-800 font-medium px-2.5 py-1 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Clear all
            </button>
          )}
          <button
            onClick={onClose}
            className="lg:hidden text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Filter Chips */}
      <FilterChips />

      <div className="space-y-3">
        {/* Price Range */}
        <CollapsibleSection title="Price" icon={DollarSign} sectionKey="price">
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Min</label>
                <input
                  type="number"
                  placeholder={`$${minPrice}`}
                  value={priceRange.min}
                  onChange={(e) => {
                    handlePriceInputChange("min", e.target.value);
                    updatePriceRange("min", e.target.value);
                  }}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Max</label>
                <input
                  type="number"
                  placeholder={`$${maxPrice}`}
                  value={priceRange.max}
                  onChange={(e) => {
                    handlePriceInputChange("max", e.target.value);
                    updatePriceRange("max", e.target.value);
                  }}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  min="0"
                />
              </div>
            </div>
            {priceError && (
              <p className="text-red-500 text-xs flex items-center gap-1">
                <X className="w-3 h-3" />
                {priceError}
              </p>
            )}
          </div>
        </CollapsibleSection>

        {/* Brands */}
        <CollapsibleSection
          title="Brands"
          icon={Filter}
          sectionKey="brands"
          count={filteredBrands.length}
          showSearch={true}
          hasOverflow={showBrandSearch}
        >
          <div className="max-h-60 overflow-y-auto space-y-0">
            {filteredBrands.length > 0 ? (
              filteredBrands.map((brand) => {
                const currentBrands = Array.isArray(localFilters.brand)
                  ? localFilters.brand
                  : [];
                const isSelected = currentBrands.includes(brand.name);

                return (
                  <label
                    key={brand.name}
                    className={`flex items-center gap-3 w-full py-1.5 rounded-lg text-md transition-all duration-100 group ${
                      isSelected
                        ? "bg-gray-50 text-gray-700 shadow-sm"
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleBrandToggle(brand.name)}
                      className=" w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-colors"
                    />
                    <div className="flex items-center gap-3 flex-1">
                      <span className="font-medium">{brand.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-900">
                        {filterStats[`brand_${brand.name}`] || 0}
                      </span>
                    </div>
                  </label>
                );
              })
            ) : (
              <p className="text-center text-gray-500 text-sm py-4">
                {brands.length === 0
                  ? "No brands available"
                  : "No brands found"}
              </p>
            )}
          </div>
        </CollapsibleSection>

        {/* Categories */}
        <CollapsibleSection
          title="Categories"
          icon={Tag}
          sectionKey="categories"
          count={filteredCategories.length}
          showSearch={true}
          hasOverflow={showCategorySearch}
        >
          <div className="max-h-60 overflow-y-auto space-y-0">
            {filteredCategories.length > 0 ? (
              filteredCategories.map((category) => {
                const currentCategories = Array.isArray(localFilters.category)
                  ? localFilters.category
                  : [];
                const isSelected = currentCategories.includes(category.name);

                return (
                  <label
                    key={category.name}
                    onClick={() => handleCategoryToggle(category.name)}
                    className={`flex items-center gap-3 w-full py-1.5 rounded-lg text-sm transition-all duration-100 group ${
                      isSelected
                        ? "bg-gray-50 text-gray-700 shadow-sm"
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleBrandToggle(category.name)}
                      className=" w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-colors"
                    />
                    <div className="flex items-center gap-3 flex-1">
                      <span className="font-medium text-left">
                        {category.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">
                        {filterStats[`category_${category.name}`] || 0}
                      </span>
                    </div>
                  </label>
                );
              })
            ) : (
              <p className="text-center text-gray-500 text-sm py-4">
                {categories.length === 0
                  ? "No categories available"
                  : "No categories found"}
              </p>
            )}
          </div>
        </CollapsibleSection>

        {/* Rating */}
        <CollapsibleSection
          title="Ratings"
          icon={Star}
          sectionKey="rating"
          count={ratings.length}
        >
          <div className="space-y-0">
            {ratings.map((rating) => {
              const currentRatings = Array.isArray(localFilters.rating)
                ? localFilters.rating
                : [];
              const isSelected = currentRatings.includes(rating);

              return (
                <label
                  key={rating}
                  onClick={() => handleRatingToggle(rating)}
                  className={`flex items-center gap-3 w-full py-1.5 rounded-lg text-sm transition-all duration-100 ${
                    isSelected
                      ? "bg-gray-50 text-gray-700 shadow-sm"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleBrandToggle(rating)}
                    className=" w-4 h-4 rounded-full border-gray-300 text-blue-600 focus:ring-blue-500 transition-colors"
                  />
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-medium">{rating}+</span>
                  <span className="text-xs text-gray-500 ml-auto">
                    {filterStats[`rating_${rating}`] || 0}
                  </span>
                </label>
              );
            })}
          </div>
        </CollapsibleSection>
      </div>

      {/* Apply Button */}
      <button
        onClick={applyFilters}
        className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium transition-colors shadow-sm hover:shadow-md"
      >
        Apply Filters
      </button>
    </div>
  );
};

export default SearchFilters;
