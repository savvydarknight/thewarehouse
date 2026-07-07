// routes/search.js - ES Module Version
import express from 'express';
import { getSearchSuggestions, searchProducts, getTrendingSearches/* , getSearchAnalytics */ } from '../controllers/searchController.js';

const router = express.Router();

// 🎯 Public Search Routes
router.get('/suggestions', getSearchSuggestions);
router.get('/products', searchProducts);
router.get('/trending', getTrendingSearches);

// 🎯 Admin Routes (optional)
/* router.get('/analytics', getSearchAnalytics); */

export default router;