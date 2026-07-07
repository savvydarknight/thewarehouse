"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _mongoose = _interopRequireDefault(require("mongoose"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// config/database.js - ES Module Version
var connectDB = function connectDB() {
  var uri, conn;
  return regeneratorRuntime.async(function connectDB$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          uri = process.env.MONGODB_URI || 'mongodb://192.168.137.1:27017/cictehro_search'; // const uri = process.env.MONGODB_URI || 'https://cictehroreactapp-production.up.railway.app/cictehro_search';

          _context.next = 4;
          return regeneratorRuntime.awrap(_mongoose["default"].connect(uri));

        case 4:
          conn = _context.sent;
          console.log("\u2705 MongoDB Connected: ".concat(conn.connection.host));
          _context.next = 13;
          break;

        case 8:
          _context.prev = 8;
          _context.t0 = _context["catch"](0);
          console.error('❌ Database connection error:', _context.t0.message);
          console.log('💡 TIP: Make sure MongoDB is running locally or use MongoDB Atlas (free tier).');
          process.exit(1);

        case 13:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 8]]);
};

var _default = connectDB;
exports["default"] = _default;