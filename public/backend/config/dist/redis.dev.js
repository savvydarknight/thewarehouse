"use strict";

var redis = require('redis');

var client = redis.createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
});
client.on('error', function (err) {
  return console.log('Redis Client Error', err);
});
client.on('connect', function () {
  return console.log('Redis Client Connected');
});

(function _callee() {
  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.next = 2;
          return regeneratorRuntime.awrap(client.connect());

        case 2:
        case "end":
          return _context.stop();
      }
    }
  });
})();

module.exports = client;