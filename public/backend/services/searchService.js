// services/searchService.js - ES Module Version
import Product from '../models/Product.js';
import SearchAnalytics from '../models/SearchAnalytics.js';
import cache from '../config/cache.js';

class SearchService {

    async getIntelligentSuggestions(query, limit = 8) {
        // Cache key for FREE caching
        const cacheKey = `suggestions:${query.toLowerCase()}:${limit}`;
        const cached = cache.get(cacheKey);

        if (cached) {
            console.log('✅ Serving suggestions from FREE cache');
            return cached;
        }

        if (!query || query.trim().length === 0) {
            const popular = await this.getPopularSearches(limit);
            cache.set(cacheKey, popular, 300); // Cache for 5 minutes
            return popular;
        }

        // FREE parallel searches
        const [productResults, categoryResults, brandResults, trendingResults] = await Promise.all([
            this.searchProductsForSuggestions(query, limit),
            this.searchCategoriesForSuggestions(query, limit),
            this.searchBrandsForSuggestions(query, limit),
            this.getTrendingRelatedSearches(query, limit)
        ]);

        const allSuggestions = [
            ...productResults.map(p => ({ ...p, type: 'product', priority: 3 })),
            ...brandResults.map(b => ({ ...b, type: 'brand', priority: 2 })),
            ...categoryResults.map(c => ({ ...c, type: 'category', priority: 1 })),
            ...trendingResults.map(t => ({ ...t, type: 'trending', priority: 0 }))
        ];

        const rankedSuggestions = this.rankSuggestions(allSuggestions, limit);

        // Cache the results
        cache.set(cacheKey, rankedSuggestions, 120); // 2 minutes

        return rankedSuggestions;
    }

    async searchProductsForSuggestions(query, limit) {
        try {
            const products = await Product.find(
                {
                    $or: [
                        { title: { $regex: query, $options: 'i' } },
                        { searchKeywords: { $in: [new RegExp(query, 'i')] } }
                    ]
                },
                { title: 1, category: 1, _id: 0 }
            ).limit(limit * 2);

            return products.map(p => ({
                text: p.title,
                category: p.category,
                score: this.calculateRelevanceScore(p.title, query)
            }));
        } catch (error) {
            console.error('Product suggestion error:', error);
            return [];
        }
    }

    async searchCategoriesForSuggestions(query, limit) {
        try {
            const categories = await Product.distinct('category', {
                category: { $regex: query, $options: 'i' }
            }).limit(limit);

            return categories.map(category => ({
                text: category,
                category: null,
                score: this.calculateRelevanceScore(category, query)
            }));
        } catch (error) {
            console.error('Category suggestion error:', error);
            return [];
        }
    }

    async searchBrandsForSuggestions(query, limit) {
        try {
            const brands = await Product.distinct('brand', {
                brand: { $regex: query, $options: 'i' }
            }).limit(limit);

            return brands.map(brand => ({
                text: brand,
                category: null,
                score: this.calculateRelevanceScore(brand, query)
            }));
        } catch (error) {
            console.error('Brand suggestion error:', error);
            return [];
        }
    }

    async getPopularSearches(limit) {
        try {
            // Get from analytics or return default popular searches
            const popularSearches = await SearchAnalytics.aggregate([
                { $group: { _id: '$query', count: { $sum: 1 } } },
                { $sort: { count: -1 } },
                { $limit: limit },
                { $project: { text: '$_id', type: 'trending', count: 1 } }
            ]);

            if (popularSearches.length > 0) {
                return popularSearches;
            }

            // Fallback to default popular searches
            return [
                { text: 'wireless headphones', type: 'trending', count: 150 },
                { text: 'smartwatch', type: 'trending', count: 120 },
                { text: 'laptop', type: 'trending', count: 95 },
                { text: 'smartphone', type: 'trending', count: 88 },
                { text: 'running shoes', type: 'trending', count: 76 }
            ].slice(0, limit);
        } catch (error) {
            console.error('Popular searches error:', error);
            return [];
        }
    }

    calculateRelevanceScore(text, query) {
        const textLower = text.toLowerCase();
        const queryLower = query.toLowerCase();

        let score = 0;

        // Exact match bonus
        if (textLower === queryLower) score += 100;

        // Starts with query bonus
        if (textLower.startsWith(queryLower)) score += 50;

        // Contains query
        if (textLower.includes(queryLower)) score += 25;

        // Word boundary matches
        const words = queryLower.split(' ');
        words.forEach(word => {
            if (textLower.includes(word)) score += 10;
        });

        return score;
    }

    rankSuggestions(suggestions, limit) {
        const seen = new Set();

        return suggestions
            .filter(suggestion => {
                const key = `${suggestion.text}-${suggestion.type}`;
                if (seen.has(key)) return false;
                seen.add(key);
                return true;
            })
            .sort((a, b) => {
                // Sort by score + priority
                const scoreA = (a.score || 0) + (a.priority * 100);
                const scoreB = (b.score || 0) + (b.priority * 100);
                return scoreB - scoreA;
            })
            .slice(0, limit)
            .map(suggestion => ({
                text: suggestion.text,
                type: suggestion.type,
                category: suggestion.category,
                count: suggestion.count
            }));
    }

    async advancedProductSearch({ query, filters, sort, pagination }) {
        const cacheKey = `search:${JSON.stringify({ query, filters, sort, pagination })}`;
        const cached = cache.get(cacheKey);

        if (cached) {
            console.log('✅ Serving search results from FREE cache');
            return cached;
        }

        let products, total;

        if (query && query.trim().length > 0) {
            // Use MongoDB text search (FREE)
            [products, total] = await Promise.all([
                Product.textSearch(query, filters, pagination.page, pagination.limit),
                this.getTextSearchCount(query, filters)
            ]);
        } else {
            // No query - use filtered find
            const matchStage = this.buildFilterStage(filters);
            [products, total] = await Promise.all([
                Product.find(matchStage)
                    .sort(this.getSortStage(sort))
                    .skip((pagination.page - 1) * pagination.limit)
                    .limit(pagination.limit)
                    .select('title price images brand category rating reviewCount'),
                Product.countDocuments(matchStage)
            ]);
        }

        const availableFilters = await this.getAvailableFilters(query, filters);

        const result = {
            products,
            pagination: {
                page: pagination.page,
                limit: pagination.limit,
                total,
                pages: Math.ceil(total / pagination.limit)
            },
            filters: availableFilters,
            relatedSearches: await this.getRelatedSearches(query)
        };

        // Cache for 2 minutes
        cache.set(cacheKey, result, 120);

        // Track search analytics
        this.trackSearchAnalytics(query, products.length, filters);

        return result;
    }

    buildFilterStage(filters) {
        const matchStage = {};

        if (filters.category) matchStage.category = filters.category;
        if (filters.brand) matchStage.brand = filters.brand;
        if (filters.price_min || filters.price_max) {
            matchStage.price = {};
            if (filters.price_min) matchStage.price.$gte = parseFloat(filters.price_min);
            if (filters.price_max) matchStage.price.$lte = parseFloat(filters.price_max);
        }
        if (filters.rating) matchStage.rating = { $gte: parseFloat(filters.rating) };

        return matchStage;
    }

    getSortStage(sort) {
        const sortOptions = {
            relevance: { score: -1, popularity: -1 },
            price_asc: { price: 1 },
            price_desc: { price: -1 },
            rating: { rating: -1 },
            popularity: { popularity: -1 },
            newest: { createdAt: -1 }
        };

        return sortOptions[sort] || sortOptions.relevance;
    }

    async getTextSearchCount(query, filters) {
        const matchStage = {
            $text: { $search: query }
        };

        // Apply filters
        Object.assign(matchStage, this.buildFilterStage(filters));

        return Product.countDocuments(matchStage);
    }

    async getAvailableFilters(query, filters) {
        const matchStage = this.buildFilterStage(filters);

        if (query) {
            matchStage.$text = { $search: query };
        }

        const [brands, categories, priceRange] = await Promise.all([
            Product.distinct('brand', matchStage),
            Product.distinct('category', matchStage),
            Product.aggregate([
                { $match: matchStage },
                {
                    $group: {
                        _id: null,
                        minPrice: { $min: '$price' },
                        maxPrice: { $max: '$price' }
                    }
                }
            ])
        ]);

        return {
            brands: brands.filter(b => b).sort(),
            categories: categories.filter(c => c).sort(),
            priceRange: priceRange[0] || { minPrice: 0, maxPrice: 1000 }
        };
    }

    async getRelatedSearches(query) {
        if (!query) return [];

        const related = await SearchAnalytics.aggregate([
            {
                $match: {
                    query: { $ne: query, $regex: query, $options: 'i' }
                }
            },
            { $group: { _id: '$query', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 5 }
        ]);

        return related.map(item => item._id);
    }

    async trackSearchAnalytics(query, resultsCount, filters) {
        try {
            await SearchAnalytics.create({
                query,
                resultsCount,
                filters,
                timestamp: new Date()
            });
        } catch (error) {
            console.error('Analytics tracking error:', error);
        }
    }

    async getTrendingRelatedSearches(query, limit) {
        // Find searches that contain similar words
        const words = query.toLowerCase().split(' ');
        const regexPattern = words.map(word => `(?=.*${word})`).join('');

        const related = await SearchAnalytics.aggregate([
            {
                $match: {
                    query: {
                        $ne: query,
                        $regex: regexPattern,
                        $options: 'i'
                    }
                }
            },
            { $group: { _id: '$query', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: limit }
        ]);

        return related.map(item => ({
            text: item._id,
            type: 'trending',
            count: item.count
        }));
    }
}

export default new SearchService();