const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/productModel'); // Ensure this matches actual path

const images = [
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=1000&auto=format&fit=crop'
];

async function updateProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/krishna_agency');
        console.log('✅ Connected to MongoDB');

        const products = await Product.find({});
        console.log(`Found ${products.length} products`);

        let updatedCount = 0;

        for (let p of products) {
            if (!p.images || p.images.length === 0) {
                // Determine images based on existing or random
                const img1 = p.image;
                const img2 = images[Math.floor(Math.random() * images.length)];
                const img3 = images[Math.floor(Math.random() * images.length)];

                p.images = [img1, img2, img3];
                await p.save();
                updatedCount++;
            }
        }

        console.log(`✅ Updated ${updatedCount} products with gallery images`);
        process.exit();
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

updateProducts();
