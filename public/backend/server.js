// server.js - ES Module Version
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/database.js';
import searchRoutes from './routes/search.js';

const app = express();

// Connect to FREE MongoDB
await connectDB();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Import routes
app.use('/api/search', searchRoutes);

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: '✅ OK',
        service: 'Cictehro Premium Search API',
        timestamp: new Date().toISOString(),
        free: true
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: '🚀 Cictehro Premium Search Engine - 100% FREE',
        version: '1.0.0',
        endpoints: {
            suggestions: 'GET /api/search/suggestions?q=query',
            products: 'GET /api/search/products?q=query&filters...',
            trending: 'GET /api/search/trending',
            analytics: 'GET /api/search/analytics'
        },
        features: [
            'Real-time intelligent suggestions',
            'Advanced filtering & sorting',
            'FREE text search with MongoDB',
            'In-memory caching',
            'Search analytics'
        ]
    });
});

const PORT = process.env.PORT || 5000;
// const PORT = process.env.PORT || 25957;

app.listen(PORT, () => {
    console.log('🚀🚀🚀 CICTEHRO SEARCH ENGINE 🚀🚀🚀');
    console.log(`📍 Port: ${PORT}`);
    console.log('✅ Backend ready! Search activated!');
});