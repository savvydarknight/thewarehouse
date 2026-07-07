"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _express = _interopRequireDefault(require("express"));

var _searchController = require("../controllers/searchController.js");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// routes/search.js - ES Module Version
var router = _express["default"].Router(); // 🎯 Public Search Routes


router.get('/suggestions', _searchController.getSearchSuggestions);
router.get('/products', _searchController.searchProducts);
router.get('/trending', _searchController.getTrendingSearches); // 🎯 Admin Routes (optional)

/* router.get('/analytics', getSearchAnalytics); */

var _default = router;
exports["default"] = _default;