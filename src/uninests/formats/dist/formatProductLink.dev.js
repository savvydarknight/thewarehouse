"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = formatProductLink;
exports.formatProductLinkAdvanced = formatProductLinkAdvanced;
exports.productLinkUtils = void 0;

// --- Product Link Formatter ---
// Rules:
// 1. Convert to lowercase
// 2. Replace spaces and special characters with hyphens
// 3. Remove consecutive hyphens
// 4. Trim hyphens from start/end
// 5. Remove diacritics/accents
// 6. Fallback: "untitled-product"
function formatProductLink(title) {
  if (!title || typeof title !== "string") return "untitled-product";
  return title // Convert to lowercase
  .toLowerCase() // Remove diacritics/accents
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Replace spaces and underscores with hyphens
  .replace(/[\s_]+/g, "-") // Remove special characters except hyphens
  .replace(/[^a-z0-9-]/g, "") // Remove consecutive hyphens
  .replace(/-+/g, "-") // Trim hyphens from start and end
  .replace(/^-+|-+$/g, "") // Ensure it's not empty after processing
  .replace(/^$/, "untitled-product");
} // Alternative version with more configuration options


function formatProductLinkAdvanced(title) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var _options$separator = options.separator,
      separator = _options$separator === void 0 ? "-" : _options$separator,
      _options$maxLength = options.maxLength,
      maxLength = _options$maxLength === void 0 ? 60 : _options$maxLength,
      _options$preserveCase = options.preserveCase,
      preserveCase = _options$preserveCase === void 0 ? false : _options$preserveCase,
      _options$allowNumbers = options.allowNumbers,
      allowNumbers = _options$allowNumbers === void 0 ? true : _options$allowNumbers,
      _options$customReplac = options.customReplacements,
      customReplacements = _options$customReplac === void 0 ? {} : _options$customReplac,
      _options$fallback = options.fallback,
      fallback = _options$fallback === void 0 ? "untitled-product" : _options$fallback;
  if (!title || typeof title !== "string") return fallback;
  var processed = title; // Apply custom character replacements first

  Object.keys(customReplacements).forEach(function (_char) {
    processed = processed.replace(new RegExp("[".concat(_char, "]"), 'g'), customReplacements[_char]);
  });
  processed = processed // Remove diacritics/accents
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Convert to lowercase if not preserving case
  .toLowerCase() // Replace spaces and common separators with chosen separator
  .replace(/[\s_.,]+/g, separator) // Remove unwanted characters
  .replace(new RegExp("[^a-z0-9".concat(separator).concat(allowNumbers ? '0-9' : '', "]"), 'g'), '') // Remove consecutive separators
  .replace(new RegExp("".concat(separator, "+"), 'g'), separator) // Trim separators from start and end
  .replace(new RegExp("^".concat(separator, "+|").concat(separator, "+$"), 'g'), ''); // Apply length limit

  if (processed.length > maxLength) {
    processed = processed.substring(0, maxLength).replace(new RegExp("".concat(separator, "+$")), '');
  }

  return processed || fallback;
} // Utility function for common product name transformations


var productLinkUtils = {
  // Generate multiple slug variants
  generateSlugVariants: function generateSlugVariants(title) {
    var baseSlug = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    var base = baseSlug || formatProductLink(title);
    var variants = [base]; // Add number suffix if similar slugs exist

    for (var i = 2; i <= 5; i++) {
      variants.push("".concat(base, "-").concat(i));
    }

    return variants;
  },
  // Validate if a slug is properly formatted
  isValidSlug: function isValidSlug(slug) {
    return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
  },
  // Convert slug back to readable title
  slugToTitle: function slugToTitle(slug) {
    return slug.replace(/-/g, ' ').replace(/\b\w/g, function (l) {
      return l.toUpperCase();
    });
  }
};
exports.productLinkUtils = productLinkUtils;