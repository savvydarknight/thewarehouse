// config/database.js - ES Module Version
import mongoose from 'mongoose';


const searchAnalyticsSchema = new mongoose.Schema({
    query: { type: String, required: true, index: true },
    resultsCount: { type: Number, default: 0 },
    filters: Map,
    userAgent: String,
    ipAddress: String,
    sessionId: String,
    timestamp: { type: Date, default: Date.now }
});

searchAnalyticsSchema.index({ query: 1, timestamp: -1 });
searchAnalyticsSchema.index({ timestamp: 1 });
export default mongoose.model('SearchAnalytics', searchAnalyticsSchema);
