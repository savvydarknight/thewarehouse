"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _mongoose = _interopRequireDefault(require("mongoose"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// models/Product.js - ES Module Version
var productSchema = new _mongoose["default"].Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  brand: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  originalPrice: {
    type: Number
  },
  images: [String],
  rating: {
    type: Number,
    "default": 0
  },
  reviewCount: {
    type: Number,
    "default": 0
  },
  stock: {
    type: Number,
    "default": 0
  },
  sold: {
    type: Number,
    "default": 0
  },
  specifications: Map,
  tags: [String],
  searchKeywords: [String],
  popularity: {
    type: Number,
    "default": 0
  },
  lastSold: Date,
  createdAt: {
    type: Date,
    "default": Date.now
  },
  updatedAt: {
    type: Date,
    "default": Date.now
  }
}); // FREE Text Search Index

productSchema.index({
  title: 'text',
  description: 'text',
  brand: 'text',
  category: 'text',
  tags: 'text',
  searchKeywords: 'text'
}); // Performance indexes (FREE)

productSchema.index({
  category: 1,
  price: 1,
  rating: -1
});
productSchema.index({
  brand: 1,
  price: 1
});
productSchema.index({
  popularity: -1,
  createdAt: -1
}); // Custom method for text search scoring

productSchema.statics.textSearch = function (query) {
  var filters = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var page = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1;
  var limit = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 20;
  var matchStage = {
    $text: {
      $search: query
    }
  }; // Apply filters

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
  return this.aggregate([{
    $match: matchStage
  }, {
    $addFields: {
      score: {
        $meta: "textScore"
      }
    }
  }, {
    $sort: {
      score: -1,
      popularity: -1
    }
  }, {
    $skip: (page - 1) * limit
  }, {
    $limit: limit
  }, {
    $project: {
      title: 1,
      price: 1,
      originalPrice: 1,
      images: 1,
      brand: 1,
      stock: 1,
      sold: 1,
      category: 1,
      rating: 1,
      reviewCount: 1,
      score: 1
    }
  }]);
};

var _default = _mongoose["default"].model('Product', productSchema);

exports["default"] = _default;