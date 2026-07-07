// controllers/searchController.js - ES Module Version
import searchService from '../services/searchService.js';

// 🎯 GET Search Suggestions
export const getSearchSuggestions = async (req, res) => {
    try {
        const { q, limit = 8 } = req.query;

        if (!q || q.trim().length === 0) {
            return res.json([]);
        }

        console.log(`🔍 Fetching suggestions for: "${q}"`);
        const suggestions = await searchService.getIntelligentSuggestions(q, parseInt(limit));

        res.json(suggestions);
    } catch (error) {
        console.error('❌ Suggestions error:', error);
        res.status(500).json({
            error: 'Failed to fetch suggestions',
            details: error.message
        });
    }
};

// 🎯 GET Advanced Product Search
export const searchProducts = async (req, res) => {
    try {
        const {
            q = '',
            category,
            price_min,
            price_max,
            rating,
            brand,
            sort = 'relevance',
            page = 1,
            limit = 20
        } = req.query;

        console.log(`🔍 Advanced search: "${q}"`, {
            category, price_min, price_max, rating, brand, sort, page, limit
        });

        const results = await searchService.advancedProductSearch({
            query: q,
            filters: { category, price_min, price_max, rating, brand },
            sort,
            pagination: { page: parseInt(page), limit: parseInt(limit) }
        });

        res.json(results);
    } catch (error) {
        console.error('❌ Product search error:', error);
        res.status(500).json({
            error: 'Search failed',
            details: error.message
        });
    }
};

// 🎯 GET Trending Searches
export const getTrendingSearches = async (req, res) => {
    try {
        const { limit = 10 } = req.query;

        console.log(`📈 Fetching trending searches`);
        const trending = await searchService.getPopularSearches(parseInt(limit));

        res.json(trending);
    } catch (error) {
        console.error('❌ Trending searches error:', error);
        res.status(500).json({
            error: 'Failed to fetch trending searches',
            details: error.message
        });
    }
};

// 🎯 GET Search Analytics (Admin)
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