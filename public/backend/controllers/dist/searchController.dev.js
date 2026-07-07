"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getTrendingSearches = exports.searchProducts = exports.getSearchSuggestions = void 0;

var _searchService = _interopRequireDefault(require("../services/searchService.js"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// controllers/searchController.js - ES Module Version
// 🎯 GET Search Suggestions
var getSearchSuggestions = function getSearchSuggestions(req, res) {
  var _req$query, q, _req$query$limit, limit, suggestions;

  return regeneratorRuntime.async(function getSearchSuggestions$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _req$query = req.query, q = _req$query.q, _req$query$limit = _req$query.limit, limit = _req$query$limit === void 0 ? 8 : _req$query$limit;

          if (!(!q || q.trim().length === 0)) {
            _context.next = 4;
            break;
          }

          return _context.abrupt("return", res.json([]));

        case 4:
          console.log("\uD83D\uDD0D Fetching suggestions for: \"".concat(q, "\""));
          _context.next = 7;
          return regeneratorRuntime.awrap(_searchService["default"].getIntelligentSuggestions(q, parseInt(limit)));

        case 7:
          suggestions = _context.sent;
          res.json(suggestions);
          _context.next = 15;
          break;

        case 11:
          _context.prev = 11;
          _context.t0 = _context["catch"](0);
          console.error('❌ Suggestions error:', _context.t0);
          res.status(500).json({
            error: 'Failed to fetch suggestions',
            details: _context.t0.message
          });

        case 15:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 11]]);
}; // 🎯 GET Advanced Product Search


exports.getSearchSuggestions = getSearchSuggestions;

var searchProducts = function searchProducts(req, res) {
  var _req$query2, _req$query2$q, q, category, price_min, price_max, rating, brand, _req$query2$sort, sort, _req$query2$page, page, _req$query2$limit, limit, results;

  return regeneratorRuntime.async(function searchProducts$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _req$query2 = req.query, _req$query2$q = _req$query2.q, q = _req$query2$q === void 0 ? '' : _req$query2$q, category = _req$query2.category, price_min = _req$query2.price_min, price_max = _req$query2.price_max, rating = _req$query2.rating, brand = _req$query2.brand, _req$query2$sort = _req$query2.sort, sort = _req$query2$sort === void 0 ? 'relevance' : _req$query2$sort, _req$query2$page = _req$query2.page, page = _req$query2$page === void 0 ? 1 : _req$query2$page, _req$query2$limit = _req$query2.limit, limit = _req$query2$limit === void 0 ? 20 : _req$query2$limit;
          console.log("\uD83D\uDD0D Advanced search: \"".concat(q, "\""), {
            category: category,
            price_min: price_min,
            price_max: price_max,
            rating: rating,
            brand: brand,
            sort: sort,
            page: page,
            limit: limit
          });
          _context2.next = 5;
          return regeneratorRuntime.awrap(_searchService["default"].advancedProductSearch({
            query: q,
            filters: {
              category: category,
              price_min: price_min,
              price_max: price_max,
              rating: rating,
              brand: brand
            },
            sort: sort,
            pagination: {
              page: parseInt(page),
              limit: parseInt(limit)
            }
          }));

        case 5:
          results = _context2.sent;
          res.json(results);
          _context2.next = 13;
          break;

        case 9:
          _context2.prev = 9;
          _context2.t0 = _context2["catch"](0);
          console.error('❌ Product search error:', _context2.t0);
          res.status(500).json({
            error: 'Search failed',
            details: _context2.t0.message
          });

        case 13:
        case "end":
          return _context2.stop();
      }
    }
  }, null, null, [[0, 9]]);
}; // 🎯 GET Trending Searches


exports.searchProducts = searchProducts;

var getTrendingSearches = function getTrendingSearches(req, res) {
  var _req$query$limit2, limit, trending;

  return regeneratorRuntime.async(function getTrendingSearches$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _req$query$limit2 = req.query.limit, limit = _req$query$limit2 === void 0 ? 10 : _req$query$limit2;
          console.log("\uD83D\uDCC8 Fetching trending searches");
          _context3.next = 5;
          return regeneratorRuntime.awrap(_searchService["default"].getPopularSearches(parseInt(limit)));

        case 5:
          trending = _context3.sent;
          res.json(trending);
          _context3.next = 13;
          break;

        case 9:
          _context3.prev = 9;
          _context3.t0 = _context3["catch"](0);
          console.error('❌ Trending searches error:', _context3.t0);
          res.status(500).json({
            error: 'Failed to fetch trending searches',
            details: _context3.t0.message
          });

        case 13:
        case "end":
          return _context3.stop();
      }
    }
  }, null, null, [[0, 9]]);
}; // 🎯 GET Search Analytics (Admin)

/* export const getSearchAnalytics = async (req, res) => {
    try {
        const { days = 7 } = req.query;

        const since = new Date();
        since.setDate(since.getDate() - parseInt(days));

        const analytics = await SearchAnalytics.aggregate([
            { $match: { timestamp: { $gte: since } } },
            {
                $group: {
                    _id: '$query',
                    totalSearches: { $sum: 1 },
                    avgResults: { $avg: '$resultsCount' },
                    lastSearched: { $max: '$timestamp' }
                }
            },
            { $sort: { totalSearches: -1 } },
            { $limit: 50 }
        ]);

        res.json(analytics);
    } catch (error) {
        console.error('❌ Analytics error:', error);
        res.status(500).json({ error: 'Failed to fetch analytics' });
    }
}; */


exports.getTrendingSearches = getTrendingSearches;