"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _mongoose = _interopRequireDefault(require("mongoose"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// config/database.js - ES Module Version
var searchAnalyticsSchema = new _mongoose["default"].Schema({
  query: {
    type: String,
    required: true,
    index: true
  },
  resultsCount: {
    type: Number,
    "default": 0
  },
  filters: Map,
  userAgent: String,
  ipAddress: String,
  sessionId: String,
  timestamp: {
    type: Date,
    "default": Date.now
  }
});
searchAnalyticsSchema.index({
  query: 1,
  timestamp: -1
});
searchAnalyticsSchema.index({
  timestamp: 1
});

var _default = _mongoose["default"].model('SearchAnalytics', searchAnalyticsSchema);

exports["default"] = _default;