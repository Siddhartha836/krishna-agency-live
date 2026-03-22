// Populate Database with 10 Sample Banners
// Run with: node seed-banners.js

const mongoose = require('mongoose');
require('dotenv').config();

const bannerSchema = new mongoose.Schema({
    title: String,
    subtitle: String,
    image: String,
    link: String,
    buttonText: String,
    isActive: Boolean,
    order: Number,
    backgroundColor: String,
    textColor: String
}, { timestamps: true });

const Banner = mongoose.model('Banner', bannerSchema);

const sampleBanners = [
    {
        title: "BEYOND ORDINARY LIVING",
        subtitle: "NEXT-GEN TECH 2024",
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1200&q=80",
        link: "/products?cat=Electronics",
        buttonText: "EXPLORE NOW",
        backgroundColor: "#1e1b4b",
        textColor: "#ffffff",
        order: 1,
        isActive: true
    },
    {
        title: "MEGA ELECTRONICS SALE",
        subtitle: "UP TO 70% OFF",
        image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1200&q=80",
        link: "/products?cat=Electronics",
        buttonText: "SHOP NOW",
        backgroundColor: "#7c2d12",
        textColor: "#ffffff",
        order: 2,
        isActive: true
    },
    {
        title: "SMART HOME REVOLUTION",
        subtitle: "AUTOMATE YOUR LIFE",
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=1200&q=80",
        link: "/products?cat=Smart Home",
        buttonText: "DISCOVER MORE",
        backgroundColor: "#0f172a",
        textColor: "#ffffff",
        order: 3,
        isActive: true
    },
    {
        title: "GAMING GEAR UNLEASHED",
        subtitle: "LEVEL UP YOUR SETUP",
        image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=1200&q=80",
        link: "/products?cat=Gaming",
        buttonText: "GAME ON",
        backgroundColor: "#581c87",
        textColor: "#ffffff",
        order: 4,
        isActive: true
    },
    {
        title: "PREMIUM AUDIO EXPERIENCE",
        subtitle: "CRYSTAL CLEAR SOUND",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80",
        link: "/products?cat=Audio",
        buttonText: "LISTEN NOW",
        backgroundColor: "#1e3a8a",
        textColor: "#ffffff",
        order: 5,
        isActive: true
    },
    {
        title: "KITCHEN ESSENTIALS",
        subtitle: "COOK LIKE A PRO",
        image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&q=80",
        link: "/products?cat=Kitchen",
        buttonText: "SHOP KITCHEN",
        backgroundColor: "#713f12",
        textColor: "#ffffff",
        order: 6,
        isActive: true
    },
    {
        title: "LUXURY TIMEPIECES",
        subtitle: "TIMELESS ELEGANCE",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&q=80",
        link: "/products?cat=Watches",
        buttonText: "VIEW COLLECTION",
        backgroundColor: "#18181b",
        textColor: "#ffffff",
        order: 7,
        isActive: true
    },
    {
        title: "CAPTURE EVERY MOMENT",
        subtitle: "PROFESSIONAL CAMERAS",
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1200&q=80",
        link: "/products?cat=Cameras",
        buttonText: "EXPLORE CAMERAS",
        backgroundColor: "#0c4a6e",
        textColor: "#ffffff",
        order: 8,
        isActive: true
    },
    {
        title: "FURNITURE MASTERPIECES",
        subtitle: "REDEFINE YOUR SPACE",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80",
        link: "/products?cat=Furniture",
        buttonText: "BROWSE FURNITURE",
        backgroundColor: "#422006",
        textColor: "#ffffff",
        order: 9,
        isActive: true
    },
    {
        title: "NEW YEAR MEGA DEALS",
        subtitle: "SAVE BIG ON EVERYTHING",
        image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&q=80",
        link: "/products",
        buttonText: "GRAB DEALS",
        backgroundColor: "#7f1d1d",
        textColor: "#ffffff",
        order: 10,
        isActive: true
    }
];

async function seedBanners() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/krishna_agency');
        console.log('✅ Connected to MongoDB');

        // Clear existing banners
        await Banner.deleteMany({});
        console.log('🗑️  Cleared existing banners');

        // Insert sample banners
        const result = await Banner.insertMany(sampleBanners);
        console.log(`✅ Successfully created ${result.length} banners!`);

        // Display created banners
        console.log('\n📋 Created Banners:');
        result.forEach((banner, index) => {
            console.log(`${index + 1}. ${banner.title} - ${banner.subtitle}`);
        });

        console.log('\n🎉 Database seeded successfully!');
        console.log('🌐 Visit http://localhost:5173 to see the banners in action!');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

seedBanners();
