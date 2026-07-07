"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _nodeCache = _interopRequireDefault(require("node-cache"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// config/cache.js - ES Module Version
// 100% FREE caching solution
var cache = new _nodeCache["default"]({
  stdTTL: 300,
  // 5 minutes default
  checkperiod: 60
});
console.log('✅ Using FREE in-memory cache');
var _default = cache;
exports["default"] = _default;