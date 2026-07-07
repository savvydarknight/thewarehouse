"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _Product = _interopRequireDefault(require("../models/Product.js"));

var _SearchAnalytics = _interopRequireDefault(require("../models/SearchAnalytics.js"));

var _cache = _interopRequireDefault(require("../config/cache.js"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(source, true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(source).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance"); }

function _iterableToArray(iter) { if (Symbol.iterator in Object(iter) || Object.prototype.toString.call(iter) === "[object Arguments]") return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) { for (var i = 0, arr2 = new Array(arr.length); i < arr.length; i++) { arr2[i] = arr[i]; } return arr2; } }

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance"); }

function _iterableToArrayLimit(arr, i) { if (!(Symbol.iterator in Object(arr) || Object.prototype.toString.call(arr) === "[object Arguments]")) { return; } var _arr = []; var _n = true; var _d = false; var _e = undefined; try { for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var SearchService =
/*#__PURE__*/
function () {
  function SearchService() {
    _classCallCheck(this, SearchService);
  }

  _createClass(SearchService, [{
    key: "getIntelligentSuggestions",
    value: function getIntelligentSuggestions(query) {
      var limit,
          cacheKey,
          cached,
          popular,
          _ref,
          _ref2,
          productResults,
          categoryResults,
          brandResults,
          trendingResults,
          allSuggestions,
          rankedSuggestions,
          _args = arguments;

      return regeneratorRuntime.async(function getIntelligentSuggestions$(_context) {
        while (1) {
          switch (_context.prev = _context.next) {
            case 0:
              limit = _args.length > 1 && _args[1] !== undefined ? _args[1] : 8;
              // Cache key for FREE caching
              cacheKey = "suggestions:".concat(query.toLowerCase(), ":").concat(limit);
              cached = _cache["default"].get(cacheKey);

              if (!cached) {
                _context.next = 6;
                break;
              }

              console.log('✅ Serving suggestions from FREE cache');
              return _context.abrupt("return", cached);

            case 6:
              if (!(!query || query.trim().length === 0)) {
                _context.next = 12;
                break;
              }

              _context.next = 9;
              return regeneratorRuntime.awrap(this.getPopularSearches(limit));

            case 9:
              popular = _context.sent;

              _cache["default"].set(cacheKey, popular, 300); // Cache for 5 minutes


              return _context.abrupt("return", popular);

            case 12:
              _context.next = 14;
              return regeneratorRuntime.awrap(Promise.all([this.searchProductsForSuggestions(query, limit), this.searchCategoriesForSuggestions(query, limit), this.searchBrandsForSuggestions(query, limit), this.getTrendingRelatedSearches(query, limit)]));

            case 14:
              _ref = _context.sent;
              _ref2 = _slicedToArray(_ref, 4);
              productResults = _ref2[0];
              categoryResults = _ref2[1];
              brandResults = _ref2[2];
              trendingResults = _ref2[3];
              allSuggestions = [].concat(_toConsumableArray(productResults.map(function (p) {
                return _objectSpread({}, p, {
                  type: 'product',
                  priority: 3
                });
              })), _toConsumableArray(brandResults.map(function (b) {
                return _objectSpread({}, b, {
                  type: 'brand',
                  priority: 2
                });
              })), _toConsumableArray(categoryResults.map(function (c) {
                return _objectSpread({}, c, {
                  type: 'category',
                  priority: 1
                });
              })), _toConsumableArray(trendingResults.map(function (t) {
                return _objectSpread({}, t, {
                  type: 'trending',
                  priority: 0
                });
              })));
              rankedSuggestions = this.rankSuggestions(allSuggestions, limit); // Cache the results

              _cache["default"].set(cacheKey, rankedSuggestions, 120); // 2 minutes


              return _context.abrupt("return", rankedSuggestions);

            case 24:
            case "end":
              return _context.stop();
          }
        }
      }, null, this);
    }
  }, {
    key: "searchProductsForSuggestions",
    value: function searchProductsForSuggestions(query, limit) {
      var _this = this;

      var products;
      return regeneratorRuntime.async(function searchProductsForSuggestions$(_context2) {
        while (1) {
          switch (_context2.prev = _context2.next) {
            case 0:
              _context2.prev = 0;
              _context2.next = 3;
              return regeneratorRuntime.awrap(_Product["default"].find({
                $or: [{
                  title: {
                    $regex: query,
                    $options: 'i'
                  }
                }, {
                  searchKeywords: {
                    $in: [new RegExp(query, 'i')]
                  }
                }]
              }, {
                title: 1,
                category: 1,
                _id: 0
              }).limit(limit * 2));

            case 3:
              products = _context2.sent;
              return _context2.abrupt("return", products.map(function (p) {
                return {
                  text: p.title,
                  category: p.category,
                  score: _this.calculateRelevanceScore(p.title, query)
                };
              }));

            case 7:
              _context2.prev = 7;
              _context2.t0 = _context2["catch"](0);
              console.error('Product suggestion error:', _context2.t0);
              return _context2.abrupt("return", []);

            case 11:
            case "end":
              return _context2.stop();
          }
        }
      }, null, null, [[0, 7]]);
    }
  }, {
    key: "searchCategoriesForSuggestions",
    value: function searchCategoriesForSuggestions(query, limit) {
      var _this2 = this;

      var categories;
      return regeneratorRuntime.async(function searchCategoriesForSuggestions$(_context3) {
        while (1) {
          switch (_context3.prev = _context3.next) {
            case 0:
              _context3.prev = 0;
              _context3.next = 3;
              return regeneratorRuntime.awrap(_Product["default"].distinct('category', {
                category: {
                  $regex: query,
                  $options: 'i'
                }
              }).limit(limit));

            case 3:
              categories = _context3.sent;
              return _context3.abrupt("return", categories.map(function (category) {
                return {
                  text: category,
                  category: null,
                  score: _this2.calculateRelevanceScore(category, query)
                };
              }));

            case 7:
              _context3.prev = 7;
              _context3.t0 = _context3["catch"](0);
              console.error('Category suggestion error:', _context3.t0);
              return _context3.abrupt("return", []);

            case 11:
            case "end":
              return _context3.stop();
          }
        }
      }, null, null, [[0, 7]]);
    }
  }, {
    key: "searchBrandsForSuggestions",
    value: function searchBrandsForSuggestions(query, limit) {
      var _this3 = this;

      var brands;
      return regeneratorRuntime.async(function searchBrandsForSuggestions$(_context4) {
        while (1) {
          switch (_context4.prev = _context4.next) {
            case 0:
              _context4.prev = 0;
              _context4.next = 3;
              return regeneratorRuntime.awrap(_Product["default"].distinct('brand', {
                brand: {
                  $regex: query,
                  $options: 'i'
                }
              }).limit(limit));

            case 3:
              brands = _context4.sent;
              return _context4.abrupt("return", brands.map(function (brand) {
                return {
                  text: brand,
                  category: null,
                  score: _this3.calculateRelevanceScore(brand, query)
                };
              }));

            case 7:
              _context4.prev = 7;
              _context4.t0 = _context4["catch"](0);
              console.error('Brand suggestion error:', _context4.t0);
              return _context4.abrupt("return", []);

            case 11:
            case "end":
              return _context4.stop();
          }
        }
      }, null, null, [[0, 7]]);
    }
  }, {
    key: "getPopularSearches",
    value: function getPopularSearches(limit) {
      var popularSearches;
      return regeneratorRuntime.async(function getPopularSearches$(_context5) {
        while (1) {
          switch (_context5.prev = _context5.next) {
            case 0:
              _context5.prev = 0;
              _context5.next = 3;
              return regeneratorRuntime.awrap(_SearchAnalytics["default"].aggregate([{
                $group: {
                  _id: '$query',
                  count: {
                    $sum: 1
                  }
                }
              }, {
                $sort: {
                  count: -1
                }
              }, {
                $limit: limit
              }, {
                $project: {
                  text: '$_id',
                  type: 'trending',
                  count: 1
                }
              }]));

            case 3:
              popularSearches = _context5.sent;

              if (!(popularSearches.length > 0)) {
                _context5.next = 6;
                break;
              }

              return _context5.abrupt("return", popularSearches);

            case 6:
              return _context5.abrupt("return", [{
                text: 'wireless headphones',
                type: 'trending',
                count: 150
              }, {
                text: 'smartwatch',
                type: 'trending',
                count: 120
              }, {
                text: 'laptop',
                type: 'trending',
                count: 95
              }, {
                text: 'smartphone',
                type: 'trending',
                count: 88
              }, {
                text: 'running shoes',
                type: 'trending',
                count: 76
              }].slice(0, limit));

            case 9:
              _context5.prev = 9;
              _context5.t0 = _context5["catch"](0);
              console.error('Popular searches error:', _context5.t0);
              return _context5.abrupt("return", []);

            case 13:
            case "end":
              return _context5.stop();
          }
        }
      }, null, null, [[0, 9]]);
    }
  }, {
    key: "calculateRelevanceScore",
    value: function calculateRelevanceScore(text, query) {
      var textLower = text.toLowerCase();
      var queryLower = query.toLowerCase();
      var score = 0; // Exact match bonus

      if (textLower === queryLower) score += 100; // Starts with query bonus

      if (textLower.startsWith(queryLower)) score += 50; // Contains query

      if (textLower.includes(queryLower)) score += 25; // Word boundary matches

      var words = queryLower.split(' ');
      words.forEach(function (word) {
        if (textLower.includes(word)) score += 10;
      });
      return score;
    }
  }, {
    key: "rankSuggestions",
    value: function rankSuggestions(suggestions, limit) {
      var seen = new Set();
      return suggestions.filter(function (suggestion) {
        var key = "".concat(suggestion.text, "-").concat(suggestion.type);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      }).sort(function (a, b) {
        // Sort by score + priority
        var scoreA = (a.score || 0) + a.priority * 100;
        var scoreB = (b.score || 0) + b.priority * 100;
        return scoreB - scoreA;
      }).slice(0, limit).map(function (suggestion) {
        return {
          text: suggestion.text,
          type: suggestion.type,
          category: suggestion.category,
          count: suggestion.count
        };
      });
    }
  }, {
    key: "advancedProductSearch",
    value: function advancedProductSearch(_ref3) {
      var query, filters, sort, pagination, cacheKey, cached, products, total, _ref4, _ref5, matchStage, _ref6, _ref7, availableFilters, result;

      return regeneratorRuntime.async(function advancedProductSearch$(_context6) {
        while (1) {
          switch (_context6.prev = _context6.next) {
            case 0:
              query = _ref3.query, filters = _ref3.filters, sort = _ref3.sort, pagination = _ref3.pagination;
              cacheKey = "search:".concat(JSON.stringify({
                query: query,
                filters: filters,
                sort: sort,
                pagination: pagination
              }));
              cached = _cache["default"].get(cacheKey);

              if (!cached) {
                _context6.next = 6;
                break;
              }

              console.log('✅ Serving search results from FREE cache');
              return _context6.abrupt("return", cached);

            case 6:
              if (!(query && query.trim().length > 0)) {
                _context6.next = 15;
                break;
              }

              _context6.next = 9;
              return regeneratorRuntime.awrap(Promise.all([_Product["default"].textSearch(query, filters, pagination.page, pagination.limit), this.getTextSearchCount(query, filters)]));

            case 9:
              _ref4 = _context6.sent;
              _ref5 = _slicedToArray(_ref4, 2);
              products = _ref5[0];
              total = _ref5[1];
              _context6.next = 22;
              break;

            case 15:
              // No query - use filtered find
              matchStage = this.buildFilterStage(filters);
              _context6.next = 18;
              return regeneratorRuntime.awrap(Promise.all([_Product["default"].find(matchStage).sort(this.getSortStage(sort)).skip((pagination.page - 1) * pagination.limit).limit(pagination.limit).select('title price images brand category rating reviewCount'), _Product["default"].countDocuments(matchStage)]));

            case 18:
              _ref6 = _context6.sent;
              _ref7 = _slicedToArray(_ref6, 2);
              products = _ref7[0];
              total = _ref7[1];

            case 22:
              _context6.next = 24;
              return regeneratorRuntime.awrap(this.getAvailableFilters(query, filters));

            case 24:
              availableFilters = _context6.sent;
              _context6.t0 = products;
              _context6.t1 = {
                page: pagination.page,
                limit: pagination.limit,
                total: total,
                pages: Math.ceil(total / pagination.limit)
              };
              _context6.t2 = availableFilters;
              _context6.next = 30;
              return regeneratorRuntime.awrap(this.getRelatedSearches(query));

            case 30:
              _context6.t3 = _context6.sent;
              result = {
                products: _context6.t0,
                pagination: _context6.t1,
                filters: _context6.t2,
                relatedSearches: _context6.t3
              };

              // Cache for 2 minutes
              _cache["default"].set(cacheKey, result, 120); // Track search analytics


              this.trackSearchAnalytics(query, products.length, filters);
              return _context6.abrupt("return", result);

            case 35:
            case "end":
              return _context6.stop();
          }
        }
      }, null, this);
    }
  }, {
    key: "buildFilterStage",
    value: function buildFilterStage(filters) {
      var matchStage = {};
      if (filters.category) matchStage.category = filters.category;
      if (filters.brand) matchStage.brand = filters.brand;

      if (filters.price_min || filters.price_max) {
        matchStage.price = {};
        if (filters.price_min) matchStage.price.$gte = parseFloat(filters.price_min);
        if (filters.price_max) matchStage.price.$lte = parseFloat(filters.price_max);
      }

      if (filters.rating) matchStage.rating = {
        $gte: parseFloat(filters.rating)
      };
      return matchStage;
    }
  }, {
    key: "getSortStage",
    value: function getSortStage(sort) {
      var sortOptions = {
        relevance: {
          score: -1,
          popularity: -1
        },
        price_asc: {
          price: 1
        },
        price_desc: {
          price: -1
        },
        rating: {
          rating: -1
        },
        popularity: {
          popularity: -1
        },
        newest: {
          createdAt: -1
        }
      };
      return sortOptions[sort] || sortOptions.relevance;
    }
  }, {
    key: "getTextSearchCount",
    value: function getTextSearchCount(query, filters) {
      var matchStage;
      return regeneratorRuntime.async(function getTextSearchCount$(_context7) {
        while (1) {
          switch (_context7.prev = _context7.next) {
            case 0:
              matchStage = {
                $text: {
                  $search: query
                }
              }; // Apply filters

              Object.assign(matchStage, this.buildFilterStage(filters));
              return _context7.abrupt("return", _Product["default"].countDocuments(matchStage));

            case 3:
            case "end":
              return _context7.stop();
          }
        }
      }, null, this);
    }
  }, {
    key: "getAvailableFilters",
    value: function getAvailableFilters(query, filters) {
      var matchStage, _ref8, _ref9, brands, categories, priceRange;

      return regeneratorRuntime.async(function getAvailableFilters$(_context8) {
        while (1) {
          switch (_context8.prev = _context8.next) {
            case 0:
              matchStage = this.buildFilterStage(filters);

              if (query) {
                matchStage.$text = {
                  $search: query
                };
              }

              _context8.next = 4;
              return regeneratorRuntime.awrap(Promise.all([_Product["default"].distinct('brand', matchStage), _Product["default"].distinct('category', matchStage), _Product["default"].aggregate([{
                $match: matchStage
              }, {
                $group: {
                  _id: null,
                  minPrice: {
                    $min: '$price'
                  },
                  maxPrice: {
                    $max: '$price'
                  }
                }
              }])]));

            case 4:
              _ref8 = _context8.sent;
              _ref9 = _slicedToArray(_ref8, 3);
              brands = _ref9[0];
              categories = _ref9[1];
              priceRange = _ref9[2];
              return _context8.abrupt("return", {
                brands: brands.filter(function (b) {
                  return b;
                }).sort(),
                categories: categories.filter(function (c) {
                  return c;
                }).sort(),
                priceRange: priceRange[0] || {
                  minPrice: 0,
                  maxPrice: 1000
                }
              });

            case 10:
            case "end":
              return _context8.stop();
          }
        }
      }, null, this);
    }
  }, {
    key: "getRelatedSearches",
    value: function getRelatedSearches(query) {
      var related;
      return regeneratorRuntime.async(function getRelatedSearches$(_context9) {
        while (1) {
          switch (_context9.prev = _context9.next) {
            case 0:
              if (query) {
                _context9.next = 2;
                break;
              }

              return _context9.abrupt("return", []);

            case 2:
              _context9.next = 4;
              return regeneratorRuntime.awrap(_SearchAnalytics["default"].aggregate([{
                $match: {
                  query: {
                    $ne: query,
                    $regex: query,
                    $options: 'i'
                  }
                }
              }, {
                $group: {
                  _id: '$query',
                  count: {
                    $sum: 1
                  }
                }
              }, {
                $sort: {
                  count: -1
                }
              }, {
                $limit: 5
              }]));

            case 4:
              related = _context9.sent;
              return _context9.abrupt("return", related.map(function (item) {
                return item._id;
              }));

            case 6:
            case "end":
              return _context9.stop();
          }
        }
      });
    }
  }, {
    key: "trackSearchAnalytics",
    value: function trackSearchAnalytics(query, resultsCount, filters) {
      return regeneratorRuntime.async(function trackSearchAnalytics$(_context10) {
        while (1) {
          switch (_context10.prev = _context10.next) {
            case 0:
              _context10.prev = 0;
              _context10.next = 3;
              return regeneratorRuntime.awrap(_SearchAnalytics["default"].create({
                query: query,
                resultsCount: resultsCount,
                filters: filters,
                timestamp: new Date()
              }));

            case 3:
              _context10.next = 8;
              break;

            case 5:
              _context10.prev = 5;
              _context10.t0 = _context10["catch"](0);
              console.error('Analytics tracking error:', _context10.t0);

            case 8:
            case "end":
              return _context10.stop();
          }
        }
      }, null, null, [[0, 5]]);
    }
  }, {
    key: "getTrendingRelatedSearches",
    value: function getTrendingRelatedSearches(query, limit) {
      var words, regexPattern, related;
      return regeneratorRuntime.async(function getTrendingRelatedSearches$(_context11) {
        while (1) {
          switch (_context11.prev = _context11.next) {
            case 0:
              // Find searches that contain similar words
              words = query.toLowerCase().split(' ');
              regexPattern = words.map(function (word) {
                return "(?=.*".concat(word, ")");
              }).join('');
              _context11.next = 4;
              return regeneratorRuntime.awrap(_SearchAnalytics["default"].aggregate([{
                $match: {
                  query: {
                    $ne: query,
                    $regex: regexPattern,
                    $options: 'i'
                  }
                }
              }, {
                $group: {
                  _id: '$query',
                  count: {
                    $sum: 1
                  }
                }
              }, {
                $sort: {
                  count: -1
                }
              }, {
                $limit: limit
              }]));

            case 4:
              related = _context11.sent;
              return _context11.abrupt("return", related.map(function (item) {
                return {
                  text: item._id,
                  type: 'trending',
                  count: item.count
                };
              }));

            case 6:
            case "end":
              return _context11.stop();
          }
        }
      });
    }
  }]);

  return SearchService;
}();

var _default = new SearchService();

exports["default"] = _default;