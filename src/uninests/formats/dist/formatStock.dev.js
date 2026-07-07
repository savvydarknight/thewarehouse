"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.formatStock = formatStock;
exports.getStockStatus = getStockStatus;
exports.getStockInfo = getStockInfo;
exports.getStockCount = getStockCount;
exports.stockUtils = void 0;

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(source, true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(source).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function formatStock(count) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var _options$showAlways = options.showAlways,
      showAlways = _options$showAlways === void 0 ? false : _options$showAlways,
      _options$lowStockThre = options.lowStockThreshold,
      lowStockThreshold = _options$lowStockThre === void 0 ? 5 : _options$lowStockThre,
      _options$outOfStockTe = options.outOfStockText,
      outOfStockText = _options$outOfStockTe === void 0 ? "Out of Stock" : _options$outOfStockTe,
      _options$lowStockTemp = options.lowStockTemplate,
      lowStockTemplate = _options$lowStockTemp === void 0 ? "Only {count} left in stock!" : _options$lowStockTemp,
      _options$inStockTempl = options.inStockTemplate,
      inStockTemplate = _options$inStockTempl === void 0 ? "In Stock ({count})" : _options$inStockTempl,
      _options$unknownText = options.unknownText,
      unknownText = _options$unknownText === void 0 ? "—" : _options$unknownText,
      _options$showCountWhe = options.showCountWhenInStock,
      showCountWhenInStock = _options$showCountWhe === void 0 ? true : _options$showCountWhe; // Handle null/undefined/NaN

  if (count == null || isNaN(count)) return unknownText; // Ensure count is a number

  var stockCount = Number(count);
  if (stockCount <= 0) return outOfStockText;

  if (stockCount < lowStockThreshold) {
    return lowStockTemplate.replace('{count}', stockCount);
  }

  if (showAlways || showCountWhenInStock) {
    return inStockTemplate.replace('{count}', stockCount);
  }

  return "In Stock";
} // Stock status classification


function getStockStatus(count) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var _options$lowStockThre2 = options.lowStockThreshold,
      lowStockThreshold = _options$lowStockThre2 === void 0 ? 5 : _options$lowStockThre2,
      _options$criticalStoc = options.criticalStockThreshold,
      criticalStockThreshold = _options$criticalStoc === void 0 ? 2 : _options$criticalStoc;
  if (count == null || isNaN(count)) return 'unknown';
  if (count <= 0) return 'out-of-stock';
  if (count <= criticalStockThreshold) return 'critical';
  if (count <= lowStockThreshold) return 'low';
  return 'in-stock';
} // Unified function that returns both display text and status


function getStockInfo(stock) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var status = getStockStatus(stock, options);
  var displayText = formatStock(stock, options);
  return {
    status: status,
    // 'unknown' | 'out-of-stock' | 'critical' | 'low' | 'in-stock'
    displayText: displayText,
    count: stock == null || isNaN(stock) ? null : Number(stock),
    isLowStock: status === 'low' || status === 'critical',
    isInStock: status === 'in-stock' || status === 'low' || status === 'critical',
    isAvailable: status !== 'out-of-stock' && status !== 'unknown'
  };
} // Simplified version for your specific use case


function getStockCount(stock) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var _options$lowStockThre3 = options.lowStockThreshold,
      lowStockThreshold = _options$lowStockThre3 === void 0 ? 5 : _options$lowStockThre3,
      _options$template = options.template,
      template = _options$template === void 0 ? "Only {count} left" : _options$template;
  if (stock == null || isNaN(stock)) return null;
  var stockCount = Number(stock);

  if (stockCount <= lowStockThreshold && stockCount > 0) {
    return template.replace('{count}', stockCount);
  }

  return null;
} // Utility functions for stock management


var stockUtils = {
  // Check if stock is running low
  isLowStock: function isLowStock(count) {
    var threshold = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 5;
    return count > 0 && count <= threshold;
  },
  // Check if stock needs restocking
  needsRestock: function needsRestock(count) {
    var threshold = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 3;
    return count <= threshold;
  },
  // Format stock for different contexts
  forDisplay: function forDisplay(count) {
    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    return formatStock(count, options);
  },
  forCart: function forCart(count) {
    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    return formatStock(count, _objectSpread({
      lowStockTemplate: "Hurry! Only {count} left"
    }, options));
  },
  forAdmin: function forAdmin(count) {
    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    return formatStock(count, _objectSpread({
      showAlways: true,
      inStockTemplate: "{count} units"
    }, options));
  }
};
exports.stockUtils = stockUtils;