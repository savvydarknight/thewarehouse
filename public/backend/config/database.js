// config/database.js - ES Module Version
import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URI || 'mongodb://192.168.137.1:27017/cictehro_search';
        // const uri = process.env.MONGODB_URI || 'https://cictehroreactapp-production.up.railway.app/cictehro_search';

        const conn = await mongoose.connect(uri);

        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error('❌ Database connection error:', error.message);
        console.log('💡 TIP: Make sure MongoDB is running locally or use MongoDB Atlas (free tier).');
        process.exit(1);
    }
};

export default connectDB;
