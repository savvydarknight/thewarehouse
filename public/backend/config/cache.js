// config/cache.js - ES Module Version
import NodeCache from 'node-cache';

// 100% FREE caching solution
const cache = new NodeCache({
    stdTTL: 300, // 5 minutes default
    checkperiod: 60
});

console.log('✅ Using FREE in-memory cache');

export default cache;