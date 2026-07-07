// models/Product.js - ES Module Version
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    images: [String],
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    stock: { type: Number, default: 0 },
    sold: { type: Number, default: 0 },
    specifications: Map,
    tags: [String],
    searchKeywords: [String],
    popularity: { type: Number, default: 0 },
    lastSold: Date,
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

// FREE Text Search Index
productSchema.index({
    title: 'text',
    description: 'text',
    brand: 'text',
    category: 'text',
    tags: 'text',
    searchKeywords: 'text'
});

// Performance indexes (FREE)
productSchema.index({ category: 1, price: 1, rating: -1 });
productSchema.index({ brand: 1, price: 1 });
productSchema.index({ popularity: -1, createdAt: -1 });

// Custom method for text search scoring
productSchema.statics.textSearch = function (query, filters = {}, page = 1, limit = 20) {
    const matchStage = {
        $text: { $search: query }
    };

    // Apply filters
    if (filters.category) matchStage.category = filters.category;
    if (filters.brand) matchStage.brand = filters.brand;
    if (filters.price_min || filters.price_max) {
        matchStage.price = {};
        if (filters.price_min) matchStage.price.$gte = parseFloat(filters.price_min);
        if (filters.price_max) matchStage.price.$lte = parseFloat(filters.price_max);
    }
    if (filters.rating) matchStage.rating = { $gte: parseFloat(filters.rating) };

    return this.aggregate([
        { $match: matchStage },
        {
            $addFields: {
                score: { $meta: "textScore" }
            }
        },
        { $sort: { score: -1, popularity: -1 } },
        { $skip: (page - 1) * limit },
        { $limit: limit },
        {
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
        }
    ]);
};

export default mongoose.model('Product', productSchema);