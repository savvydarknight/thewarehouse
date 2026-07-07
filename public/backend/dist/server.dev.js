"use strict";

require('dotenv').config();

var express = require('express');

var cors = require('cors');

var connectDB = require('./config/database');

var app = express(); // Connect to FREE MongoDB

connectDB(); // Middleware

app.use(cors());
app.use(express.json({
  limit: '10mb'
})); // Routes

app.use('/api/search', require('./routes/search')); // Health check

app.get('/health', function (req, res) {
  res.json({
    status: '✅ OK',
    service: 'Cictehro Premium Search API',
    timestamp: new Date().toISOString(),
    free: true
  });
}); // Root endpoint

app.get('/', function (req, res) {
  res.json({
    message: '🚀 Cictehro Premium Search Engine - 100% FREE',
    version: '1.0.0',
    endpoints: {
      suggestions: 'GET /api/search/suggestions?q=query',
      products: 'GET /api/search/products?q=query&filters...',
      trending: 'GET /api/search/trending',
      analytics: 'GET /api/search/analytics'
    },
    features: ['Real-time intelligent suggestions', 'Advanced filtering & sorting', 'FREE text search with MongoDB', 'In-memory caching', 'Search analytics']
  });
});
var PORT = process.env.PORT || 5000;
app.listen(PORT, function () {
  console.log('🚀🚀🚀 CICTEHRO PREMIUM SEARCH ENGINE 🚀🚀🚀');
  console.log("\uD83D\uDCCD Port: ".concat(PORT));
  console.log("\uD83D\uDCB8 Cost: 100% FREE");
  console.log("\uD83D\uDD0D Endpoints:");
  console.log("   http://localhost:".concat(PORT, "/api/search/suggestions?q=iphone"));
  console.log("   http://localhost:".concat(PORT, "/api/search/products?q=laptop&rating=4"));
  console.log("   http://localhost:".concat(PORT, "/api/search/trending"));
  console.log('');
  console.log('✅ Backend ready! Now let\'s build the frontend...');
});