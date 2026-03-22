const products = [];

const categories = [
    { name: 'Electronics', sub: ['Mobiles', 'Laptops', 'TVs', 'Audio', 'Cameras', 'Tablets'] },
    { name: 'Furniture', sub: ['Sofa', 'Bed', 'Chair', 'Table', 'Decor'] },
    { name: 'Audio', sub: ['Headphones', 'Soundbars', 'Smart Speakers', 'TWS Earbuds', 'Amps'] },
    { name: 'Appliances', sub: ['Refrigerators', 'Washing Machines', 'Microwaves', 'AC Units', 'Air Purifiers'] },
    { name: 'Cameras', sub: ['DSLR', 'Mirrorless', 'Action Cams', 'Lenses', 'Drones'] },
    { name: 'Watches', sub: ['Smartwatches', 'Luxury Analog', 'Chronographs', 'Fitness Bands', 'Vintage'] },
    { name: 'Kitchen', sub: ['Mixers', 'Juicers', 'Coffee Machines', 'Dishwashers', 'Cooktops'] },
    { name: 'Gaming', sub: ['Consoles', 'Gaming Laptops', 'Mech Keyboards', 'VR Headsets', 'Controllers'] },
    { name: 'Smart Home', sub: ['Security Cams', 'Smart Hubs', 'Lighting Systems', 'Video Doorbells', 'Thermostats'] },
    { name: 'Displays', sub: ['OLED TVs', 'Projectors', 'Curved Monitors', 'Digital Frames', 'Public Displays'] }
];

const brands = ['Sony', 'Samsung', 'KA Signature', 'Heritage', 'Apple', 'HP', 'Bose', 'LG', 'Canon', 'Nikon', 'Herman Miller', 'IKEA Luxury', 'Asus', 'Dell', 'Logitech', 'Miele', 'Whirlpool', 'Siemens', 'Omega', 'Rolex'];

const images = [
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853',
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
    'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd',
    'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0',
    'https://images.unsplash.com/photo-1621330396173-e41b1cafd17f',
    'https://images.unsplash.com/photo-1616489953149-80497559e1fe',
    'https://images.unsplash.com/photo-1593305841991-05c297ba4575',
    'https://images.unsplash.com/photo-1502920917128-1aa500764cbd',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30'
];

// Add 10 Specific Elite Tier Products
const eliteProducts = [
    {
        name: "iPhone 16 Pro Max 'Celestial' 1TB",
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d256e?q=80&w=2070&auto=format&fit=crop",
        description: "The ultimate expression of mobile technology. Titanium build with Grade 5 structural integrity.",
        brand: "Apple",
        category: "Electronics",
        price: 184900,
        countInStock: 12,
        rating: 4.9,
        numReviews: 842,
        isFeatured: true,
        details: [{ label: "Material", val: "Aerospace Titanium" }, { label: "Session", val: "KA First Reserve" }]
    },
    {
        name: "Herman Miller Embody 'Neural' Edition",
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1964&auto=format&fit=crop",
        description: "Engineered for elite cognitive endurance. The blueprint of ergonomic excellence.",
        brand: "Herman Miller",
        category: "Furniture",
        price: 215000,
        countInStock: 8,
        rating: 5.0,
        numReviews: 124,
        isFeatured: true,
        details: [{ label: "Ergonomics", val: "Dynamic Pixel Matrix" }, { label: "Design", val: "Heritage Blueprint" }]
    },
    {
        name: "Sony Alpha 9 III 'Quantum' Body",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1964&auto=format&fit=crop",
        description: "The world's first global shutter full-frame image sensor. Capture the unattainable.",
        brand: "Sony",
        category: "Cameras",
        price: 549990,
        countInStock: 3,
        rating: 4.8,
        numReviews: 45,
        isFeatured: true,
        details: [{ label: "Sensor", val: "Exmor RS Global" }, { label: "Speed", val: "120 fps Burst" }]
    },
    {
        name: "Rolex Submariner 'Deep Blue' Vault",
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2080&auto=format&fit=crop",
        description: "A legend of the deep. Hand-assembled in the KA Swiss Curation Wing.",
        brand: "Rolex",
        category: "Watches",
        price: 890000,
        countInStock: 2,
        rating: 5.0,
        numReviews: 12,
        isFeatured: true,
        details: [{ label: "Movement", val: "Calibre 3235" }, { label: "Tier", val: "KA Eternal" }]
    },
    {
        name: "Bose Ultra Soundbar 'Vortex' Suite",
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=2070&auto=format&fit=crop",
        description: "Cinematic immersion that defies physics. A symphony for the modern architect.",
        brand: "Bose",
        category: "Audio",
        price: 104900,
        countInStock: 15,
        rating: 4.7,
        numReviews: 320,
        isFeatured: true,
        details: [{ label: "Audio", val: "Dolby Atmos 9.1" }, { label: "Sync", val: "KA Neural Link" }]
    },
    {
        name: "Leica Q3 'Monochrome' Edition",
        image: "https://images.unsplash.com/photo-1516961642265-531546e84af2?q=80&w=1974&auto=format&fit=crop",
        description: "Pure light capture. The definitive tool for the artistic purist.",
        brand: "Leica",
        category: "Cameras",
        price: 595000,
        countInStock: 5,
        rating: 4.9,
        numReviews: 28,
        isFeatured: true,
        details: [{ label: "Sensor", val: "60MP BSI" }, { label: "Lens", val: "Summilux 28mm f/1.7" }]
    },
    {
        name: "Bang & Olufsen Beovision Harmony 88",
        image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=1974&auto=format&fit=crop",
        description: "Sculptural perfection. Unfolds like a butterfly to reveal 8K OLED mastery.",
        brand: "Bang & Olufsen",
        category: "Displays",
        price: 1850000,
        countInStock: 1,
        rating: 5.0,
        numReviews: 8,
        isFeatured: true,
        details: [{ label: "Panel", val: "LG OLED 8K" }, { label: "Sound", val: "Beolab Integration" }]
    },
    {
        name: "Dyson Purifier Big+Quiet Formaldehyde",
        image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?q=80&w=2070&auto=format&fit=crop",
        description: "Silent purification for large open spaces. Destroys pollutants at a molecular level.",
        brand: "Dyson",
        category: "Smart Home",
        price: 68900,
        countInStock: 20,
        rating: 4.6,
        numReviews: 145,
        isFeatured: true,
        details: [{ label: "Range", val: "100m² Coverage" }, { label: "Filter", val: "HEPA H13" }]
    },
    {
        name: "Samsung Odyssey Ark 2nd Gen",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop",
        description: "A personal gaming theater. Rotate the world to your perspective.",
        brand: "Samsung",
        category: "Gaming",
        price: 219999,
        countInStock: 6,
        rating: 4.5,
        numReviews: 89,
        isFeatured: true,
        details: [{ label: "Curvature", val: "1000R" }, { label: "Refresh", val: "165Hz" }]
    },
    {
        name: "Sub-Zero Pro 48 Refrigerator",
        image: "https://images.unsplash.com/photo-1571175443880-49e1d58b794a?q=80&w=2070&auto=format&fit=crop",
        description: "The professional kitchen standard. Dual refrigeration for ultimate freshness.",
        brand: "Sub-Zero",
        category: "Appliances",
        price: 1250000,
        countInStock: 2,
        rating: 4.9,
        numReviews: 15,
        isFeatured: true,
        details: [{ label: "Material", val: "Stainless Steel" }, { label: "Capacity", val: "850 Liters" }]
    },
    {
        name: "Devialet Phantom I 108dB",
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=2070&auto=format&fit=crop",
        description: "Implosive sound. Physical impact. The ultimate connected speaker.",
        brand: "Devialet",
        category: "Audio",
        price: 279000,
        countInStock: 8,
        rating: 4.8,
        numReviews: 67,
        isFeatured: true,
        details: [{ label: "Power", val: "1100 Watts RMS" }, { label: "Finish", val: "Gold Leaf" }]
    },
    {
        name: "Eames Lounge Chair & Ottoman",
        image: "https://images.unsplash.com/photo-1567538096630-e99482672606?q=80&w=2070&auto=format&fit=crop",
        description: "The 20th-century icon. Authenticity certified by Herman Miller.",
        brand: "Herman Miller",
        category: "Furniture",
        price: 650000,
        countInStock: 4,
        rating: 5.0,
        numReviews: 210,
        isFeatured: true,
        details: [{ label: "Leather", val: "Stow Black" }, { label: "Wood", val: "Oiled Walnut" }]
    },
    {
        name: "Breville Oracle Touch Espresso",
        image: "https://images.unsplash.com/photo-1520970014086-2208d157c9e2?q=80&w=2070&auto=format&fit=crop",
        description: "Automated touchscreen barista. Third wave specialty coffee at home.",
        brand: "Breville",
        category: "Kitchen",
        price: 245000,
        countInStock: 10,
        rating: 4.7,
        numReviews: 180,
        isFeatured: true,
        details: [{ label: "Pressure", val: "9 Bar" }, { label: "Grinder", val: "Integrated Conical" }]
    },
    {
        name: "Tag Heuer Connected Calibre E4",
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2080&auto=format&fit=crop",
        description: "Luxury meets performance. Swiss watchmaking with advanced wellness sensors.",
        brand: "Tag Heuer",
        category: "Watches",
        price: 180000,
        countInStock: 12,
        rating: 4.4,
        numReviews: 95,
        isFeatured: true,
        details: [{ label: "OS", val: "Wear OS" }, { label: "Case", val: "Titanium" }]
    }
];

products.push(...eliteProducts);

const brandProducts = [
    {
        name: "Haier 630L Side-by-Side Refrigerator",
        image: "https://images.unsplash.com/photo-1571175443880-49e1d58b794a?q=80&w=2070&auto=format&fit=crop",
        description: "Expertly designed with Magic Cooling technology. The black glass finish adds a touch of modern elegance to your kitchen.",
        brand: "Haier",
        category: "Appliances",
        price: 64990,
        countInStock: 25,
        rating: 4.5,
        numReviews: 142,
        isFeatured: true,
        details: [{ label: "Capacity", val: "630 Liters" }, { label: "Type", val: "Side-by-Side" }]
    },
    {
        name: "Haier 55 Inch 4K Ultra HD Smart LED TV",
        image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=1974&auto=format&fit=crop",
        description: "Bezel-less all-screen display with Dolby Audio. Experience 4K clarity like never before.",
        brand: "Haier",
        category: "Electronics",
        price: 42000,
        countInStock: 18,
        rating: 4.3,
        numReviews: 89,
        isFeatured: false,
        details: [{ label: "Resolution", val: "3840x2160" }, { label: "OS", val: "Android TV" }]
    },
    {
        name: "Samsung 653L Convertible 5-in-1 Refrigerator",
        image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?q=80&w=2070&auto=format&fit=crop",
        description: "Twin Cooling Plus technology ensures your food stays fresh twice as long. Convertible modes for flexible storage.",
        brand: "Samsung",
        category: "Appliances",
        price: 78900,
        countInStock: 15,
        rating: 4.8,
        numReviews: 320,
        isFeatured: true,
        details: [{ label: "Modes", val: "5 Conversion Modes" }, { label: "Compressor", val: "Digital Inverter" }]
    },
    {
        name: "Samsung Neo QLED 8K Smart TV 65\"",
        image: "https://images.unsplash.com/photo-1601944179066-29786cb9d32a?q=80&w=2070&auto=format&fit=crop",
        description: "Infinity One Design with Quantum Matrix Technology Pro. The absolute pinnacle of picture quality.",
        brand: "Samsung",
        category: "Electronics",
        price: 214990,
        countInStock: 5,
        rating: 4.9,
        numReviews: 56,
        isFeatured: true,
        details: [{ label: "Display", val: "Neo QLED 8K" }, { label: "Processor", val: "Neural Quantum 8K" }]
    },
    {
        name: "Samsung 7kg Fully-Automatic Front Load",
        image: "https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?q=80&w=1974&auto=format&fit=crop",
        description: "EchoBubble technology delivers powerful cleaning even at low temperatures. Hygiene Steam cycle included.",
        brand: "Samsung",
        category: "Appliances",
        price: 32500,
        countInStock: 40,
        rating: 4.6,
        numReviews: 210,
        isFeatured: false,
        details: [{ label: "Capacity", val: "7kg" }, { label: "Tech", val: "EcoBubble" }]
    },
    {
        name: "LG 260L Smart Inverter Frost-Free Double Door",
        image: "https://images.unsplash.com/photo-1571175443880-49e1d58b794a?q=80&w=2070&auto=format&fit=crop",
        description: "Smart Inverter Compressor for energy efficiency and less noise. Multi Air Flow system.",
        brand: "LG",
        category: "Appliances",
        price: 26990,
        countInStock: 50,
        rating: 4.5,
        numReviews: 450,
        isFeatured: false,
        details: [{ label: "Star Rating", val: "3 Star" }, { label: "Cooling", val: "Door Cooling+" }]
    },
    {
        name: "LG OLED evo C3 55 Inch 4K Smart TV",
        image: "https://images.unsplash.com/photo-1509281373149-e957c629640d?q=80&w=1928&auto=format&fit=crop",
        description: "Self-lit pixels for infinite contrast. 100% color fidelity and volume.",
        brand: "LG",
        category: "Electronics",
        price: 129990,
        countInStock: 10,
        rating: 4.9,
        numReviews: 125,
        isFeatured: true,
        details: [{ label: "Panel", val: "OLED evo" }, { label: "Gaming", val: "0.1ms Response" }]
    },
    {
        name: "LG 32L Convection Microwave Oven",
        image: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?q=80&w=1962&auto=format&fit=crop",
        description: "All-in-one cooking solution. Features Diet Fry, Roti Basket, and 360-degree motorized rotisserie.",
        brand: "LG",
        category: "Kitchen",
        price: 18500,
        countInStock: 30,
        rating: 4.4,
        numReviews: 180,
        isFeatured: false,
        details: [{ label: "Capacity", val: "32 Liters" }, { label: "Power", val: "Convection 2500W" }]
    },
    {
        name: "Sony Bravia XR 65 Inch 4K OLED TV",
        image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=1974&auto=format&fit=crop",
        description: "Cognitive Processor XR understands how humans see and hear for true immersion.",
        brand: "Sony",
        category: "Electronics",
        price: 249900,
        countInStock: 4,
        rating: 5.0,
        numReviews: 42,
        isFeatured: true,
        details: [{ label: "Processor", val: "XR Cognitive" }, { label: "Sound", val: "Acoustic Surface" }]
    },
    {
        name: "Sony PS5 Console (Slim Disc Edition)",
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=2070&auto=format&fit=crop",
        description: "Play Has No Limits. Lightning speed, haptic feedback, and 3D Audio.",
        brand: "Sony",
        category: "Gaming",
        price: 54990,
        countInStock: 100,
        rating: 4.9,
        numReviews: 1500,
        isFeatured: true,
        details: [{ label: "Storage", val: "1TB SSD" }, { label: "Output", val: "8K/4K 120Hz" }]
    },
    {
        name: "Whirlpool 570L Inverter Frost-Free Multi-Door",
        image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?q=80&w=2070&auto=format&fit=crop",
        description: "Bottom mount refrigerator with adaptive intelligence technology. 3-door advantage.",
        brand: "Whirlpool",
        category: "Appliances",
        price: 61400,
        countInStock: 12,
        rating: 4.4,
        numReviews: 98,
        isFeatured: false,
        details: [{ label: "Tech", val: "Adaptive Intelligence" }, { label: "Efficiency", val: "Energy Saving" }]
    }
];

products.push(...brandProducts);

// Generate 100 unique products for each category
const targetCategories = [
    'Electronics', 'Furniture', 'Audio', 'Appliances', 'Cameras',
    'Watches', 'Kitchen', 'Gaming', 'Smart Home'
];

// Helper to find subcategories
const getSubCats = (catName) => {
    const found = categories.find(c => c.name === catName);
    return found ? found.sub : ['General'];
};

let globalCounter = eliteProducts.length + 1;

targetCategories.forEach(catName => {
    const subCats = getSubCats(catName);

    for (let j = 1; j <= 100; j++) {
        const subCat = subCats[j % subCats.length];
        const brand = brands[(j + globalCounter) % brands.length];
        const imgUrl = images[(j + globalCounter) % images.length];

        products.push({
            name: `${brand} ${subCat} ${globalCounter}X`,
            image: `${imgUrl}?q=80&w=1000&auto=format&fit=crop`,
            images: [
                `${imgUrl}?q=80&w=1000&auto=format&fit=crop`,
                `${images[(j + 1) % images.length]}?q=80&w=1000&auto=format&fit=crop`,
                `${images[(j + 2) % images.length]}?q=80&w=1000&auto=format&fit=crop`
            ],
            description: `A premium ${subCat.toLowerCase()} from the ${catName} collection. Engineered by ${brand} and verified by Krishna Agency. Series ${globalCounter}X features advanced ergonomics and sustainable materials.`,
            brand: brand,
            category: catName,
            price: 15000 + (Math.floor(Math.random() * 200000)),
            mrp: 0, // Will be set below
            countInStock: Math.floor(Math.random() * 50) + 5,
            rating: 3.5 + (Math.random() * 1.5),
            numReviews: Math.floor(Math.random() * 500),
            isFeatured: Math.random() > 0.9, // 10% chance
            details: [
                { label: "Type", val: subCat },
                { label: "Series", val: `KA-${catName.substring(0, 3).toUpperCase()}-${globalCounter}` },
                { label: "Warranty", val: "KA Gold Shield" }
            ]
        });

        // Finalize MRP
        const lastProduct = products[products.length - 1];
        lastProduct.mrp = Math.floor(lastProduct.price * (1.15 + Math.random() * 0.25));

        globalCounter++;
    }
});

// Ensure all elite products also have MRP
products.forEach(p => {
    if (!p.mrp || p.mrp === 0) {
        p.mrp = Math.floor(p.price * 1.25);
    }
});

module.exports = products;
