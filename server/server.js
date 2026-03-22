const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

console.log('🚀 Starting Server Initialization...');

// Import Routes
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const bannerRoutes = require('./routes/bannerRoutes');
console.log('BannerRoutes Type:', typeof bannerRoutes);
console.log('BannerRoutes is function?', typeof bannerRoutes === 'function');
const authRoutes = require('./routes/authRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

console.log('✅ Routes Imported Successfully');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

// Security Middleware (Temporarily Disabled to resolve query property error)
// app.use(helmet());
// app.use(mongoSanitize());
// app.use(xss());

// Rate Limiting (Temporarily Disabled)
/*
const limiter = rateLimit({
    windowMs: 10 * 60 * 1000, 
    max: 100, 
    message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);
*/

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/krishna_agency')
    .then(() => console.log('✅ Divine Connection Established with MongoDB'))
    .catch(err => console.log('❌ Connection Failure:', err));

// Register Routes
console.log('📡 Registering API Endpoint mapping...');

app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/banners', bannerRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);

console.log('✅ All API Endpoints Registered');

// --------------------------
// LIVE PRODUCTION DEPLOYMENT
// --------------------------
if (process.env.NODE_ENV === 'production') {
    console.log('🌎 Running in LIVE PRODUCTION Mode. Serving static client...');
    app.use(express.static(path.join(__dirname, '../client/dist')));

    app.use((req, res, next) => {
        if (req.path.startsWith('/api')) return next();
        res.sendFile(
            path.resolve(__dirname, '../', 'client', 'dist', 'index.html')
        );
    });
} else {
    app.get('/', (req, res) => {
        res.json({ message: 'Welcome to the Krishna Agency API Console', version: '2.0.0-Divine' });
    });
}

app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Agency Server running on http://localhost:${PORT}`);
    console.log(`👉 Banners API available at http://localhost:${PORT}/api/banners`);
});
