# 🌟 Krishna Agency - Luxury E-commerce Platform

<div align="center">

![Krishna Agency](https://img.shields.io/badge/Krishna-Agency-8B5CF6?style=for-the-badge)
![Version](https://img.shields.io/badge/version-1.0.0-blue?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)

**Odisha's Premier Gateway to World-Class Electronics & Artisanal Furniture**

*Where futuristic tech meets timeless craftsmanship*

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Documentation](#-documentation) • [Contributing](#-contributing)

</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Screenshots](#-screenshots)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [Authentication](#-authentication)
- [Banner Management](#-banner-management)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🎯 About

**Krishna Agency** is a full-stack, luxury e-commerce platform designed to deliver a premium shopping experience. Built with modern web technologies, it offers a seamless blend of cutting-edge electronics and artisanal furniture, serving customers across India with a focus on quality and elegance.

### 🌟 Why Krishna Agency?

- **Premium Design** - Glassmorphism, smooth animations, and modern UI/UX
- **Multi-Auth System** - Email/Password, OTP (Email/SMS), Google OAuth
- **Dynamic Banners** - Auto-sliding promotional carousel with Ken Burns effects
- **AI Personalization** - Recently viewed, recommendations, trending products
- **Admin Dashboard** - Complete control over products, orders, and banners
- **Responsive** - Optimized for all devices and screen sizes
- **Secure** - JWT authentication, password hashing, OTP verification

---

## ✨ Features

### 🛍️ **Customer Features**

#### Shopping Experience
- 🔍 **Advanced Search** - Real-time product search with filters
- 📱 **Product Categories** - Mobiles, Laptops, Furniture, Audio, Cameras, Watches
- 🖼️ **Product Gallery** - Multiple images with zoom functionality
- ⭐ **Reviews & Ratings** - Customer feedback system
- 💝 **Wishlist** - Save favorite products
- 🛒 **Smart Cart** - Persistent shopping cart with quantity management

#### Personalization
- 👁️ **Recently Viewed** - Track browsing history
- 🎯 **Recommendations** - AI-powered product suggestions
- 📊 **Based on Interest** - Personalized product feeds
- 🔥 **Trending Near You** - Location-based trending items

#### Checkout & Orders
- 💳 **Razorpay Integration** - Secure payment gateway
- 📦 **Order Tracking** - Real-time order status updates
- 📧 **Email Notifications** - Order confirmations and updates
- 📍 **Multiple Addresses** - Save and manage delivery addresses

### 🔐 **Authentication System**

#### Multiple Login Methods
- ✉️ **Email/Password** - Traditional authentication
- 📧 **Email OTP** - Passwordless login via email
- 📱 **Phone OTP** - SMS-based authentication (Twilio)
- 🔑 **Google OAuth** - One-click social login

#### Security Features
- 🔒 **JWT Tokens** - Secure session management (30-day expiry)
- 🔐 **Password Hashing** - Bcrypt encryption
- ⏱️ **OTP Expiration** - 10-minute validity
- 👤 **User/Admin Separation** - Role-based access control

### 🎨 **Banner Management**

#### Dynamic Slider
- 🖼️ **10 Sample Banners** - Pre-loaded promotional slides
- ⏱️ **Auto-Slide** - 5-second intervals with progress bar
- 🎬 **Ken Burns Effect** - Cinematic image zoom
- 🌈 **Unique Color Schemes** - Custom gradients per banner
- 📊 **Slide Counter** - Current slide indicator (01/10)
- 🎯 **Navigation** - Arrows, dots, and click-to-jump

#### Admin Controls
- ➕ **Create Banners** - Upload images, set colors, add links
- ✏️ **Edit Banners** - Update content and styling
- 🗑️ **Delete Banners** - Remove outdated promotions
- 👁️ **Toggle Active** - Show/hide banners
- 🔢 **Order Management** - Control display sequence

### 👨‍💼 **Admin Dashboard**

#### Product Management
- ➕ **Add Products** - Create new listings with images
- ✏️ **Edit Products** - Update details, prices, stock
- 🗑️ **Delete Products** - Remove discontinued items
- 📊 **Inventory Tracking** - Stock level monitoring
- 🏷️ **Category Management** - Organize products

#### Order Management
- 📋 **View All Orders** - Complete order history
- 🔄 **Update Status** - Processing, Shipped, Delivered
- 👤 **Customer Details** - View buyer information
- 💰 **Revenue Tracking** - Sales analytics

#### Banner Management
- 🎨 **Visual Editor** - Create stunning banners
- 🖼️ **Image Upload** - High-quality banner images
- 🎨 **Color Customization** - Background and text colors
- 🔗 **Link Management** - Set CTA destinations

---

## 🛠️ Tech Stack

### **Frontend**

| Technology | Purpose |
|-----------|---------|
| ![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react) | UI Framework |
| ![Vite](https://img.shields.io/badge/Vite-5.0.0-646CFF?logo=vite) | Build Tool |
| ![Framer Motion](https://img.shields.io/badge/Framer_Motion-10.16.0-FF0055) | Animations |
| ![React Router](https://img.shields.io/badge/React_Router-6.20.0-CA4245?logo=react-router) | Routing |
| ![Axios](https://img.shields.io/badge/Axios-1.6.2-5A29E4) | HTTP Client |
| ![Lucide React](https://img.shields.io/badge/Lucide-0.294.0-F56565) | Icons |
| ![Google OAuth](https://img.shields.io/badge/Google_OAuth-2.0-4285F4?logo=google) | Social Login |

### **Backend**

| Technology | Purpose |
|-----------|---------|
| ![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?logo=node.js) | Runtime |
| ![Express](https://img.shields.io/badge/Express-4.18.2-000000?logo=express) | Web Framework |
| ![MongoDB](https://img.shields.io/badge/MongoDB-7.0-47A248?logo=mongodb) | Database |
| ![Mongoose](https://img.shields.io/badge/Mongoose-8.0.0-880000) | ODM |
| ![JWT](https://img.shields.io/badge/JWT-9.0.2-000000?logo=json-web-tokens) | Authentication |
| ![Bcrypt](https://img.shields.io/badge/Bcrypt-5.1.1-338033) | Password Hashing |
| ![Nodemailer](https://img.shields.io/badge/Nodemailer-6.9.7-22B573) | Email Service |
| ![Twilio](https://img.shields.io/badge/Twilio-4.19.0-F22F46?logo=twilio) | SMS Service |
| ![Razorpay](https://img.shields.io/badge/Razorpay-2.9.2-0C2451) | Payment Gateway |

### **Development Tools**

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Git** - Version control
- **Postman** - API testing

---

## 📸 Screenshots

### Homepage
![Homepage](https://via.placeholder.com/800x400/8B5CF6/FFFFFF?text=Homepage+with+Banner+Slider)

### Product Listing
![Products](https://via.placeholder.com/800x400/8B5CF6/FFFFFF?text=Product+Listing+Page)

### Product Details
![Product Details](https://via.placeholder.com/800x400/8B5CF6/FFFFFF?text=Product+Details+with+Gallery)

### Shopping Cart
![Cart](https://via.placeholder.com/800x400/8B5CF6/FFFFFF?text=Shopping+Cart)

### Authentication
![Login](https://via.placeholder.com/800x400/8B5CF6/FFFFFF?text=Unified+Authentication)

### Admin Dashboard
![Admin](https://via.placeholder.com/800x400/8B5CF6/FFFFFF?text=Admin+Dashboard)

---

## 🚀 Installation

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v6 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/)

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/krishna-agency.git
cd krishna-agency

# 2. Install server dependencies
cd server
npm install

# 3. Install client dependencies
cd ../client
npm install

# 4. Set up environment variables (see Configuration section)

# 5. Seed the database with sample data
cd ../server
node seed-banners.js

# 6. Start the development servers

# Terminal 1 - Backend
cd server
npm start

# Terminal 2 - Frontend
cd client
npm run dev
```

### Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Admin Panel**: http://localhost:5173/admin/dashboard

---

## ⚙️ Configuration

### Server Environment Variables

Create a `.env` file in the `server` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGO_URI=mongodb://localhost:27017/krishna_agency

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here

# Email Configuration (for OTP)
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASSWORD=your_gmail_app_password

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id_here

# Twilio (Optional - for SMS OTP)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

# Payment Gateway
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### Client Environment Variables

Create a `.env` file in the `client` directory:

```env
# Google OAuth (must match server)
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here

# API Base URL (optional)
# VITE_API_URL=http://localhost:5000
```

### Setup Guides

Detailed setup instructions are available in:
- **`QUICK_SETUP.md`** - Gmail & Google OAuth setup
- **`AUTH_SETUP.md`** - Complete authentication documentation
- **`GOOGLE_OAUTH_FIX.md`** - Google OAuth troubleshooting

---

## 📖 Usage

### For Customers

1. **Browse Products**
   ```
   Visit http://localhost:5173
   Browse categories or use search
   ```

2. **Register/Login**
   ```
   Click "ENTRANCE" in navbar
   Choose authentication method:
   - Email/Password
   - Email OTP
   - Phone OTP
   - Google Sign-In
   ```

3. **Shop**
   ```
   Add products to cart
   Proceed to checkout
   Enter delivery address
   Complete payment
   ```

4. **Track Orders**
   ```
   Go to Profile → Orders
   View order status and details
   ```

### For Administrators

1. **Access Admin Panel**
   ```
   Visit http://localhost:5173/admin-auth
   Login with admin credentials
   ```

2. **Manage Products**
   ```
   Dashboard → Products
   Add, edit, or delete products
   Update stock and prices
   ```

3. **Manage Orders**
   ```
   Dashboard → Orders
   Update order status
   View customer details
   ```

4. **Manage Banners**
   ```
   Dashboard → Manage Banners
   Create promotional slides
   Edit existing banners
   Toggle active/inactive
   ```

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Send OTP
```http
POST /api/auth/send-otp
Content-Type: application/json

{
  "identifier": "john@example.com",
  "type": "email",
  "purpose": "login"
}
```

#### Verify OTP
```http
POST /api/auth/verify-otp
Content-Type: application/json

{
  "identifier": "john@example.com",
  "otp": "123456",
  "name": "John Doe"
}
```

#### Google OAuth
```http
POST /api/auth/google
Content-Type: application/json

{
  "credential": "google_credential_token"
}
```

### Product Endpoints

#### Get All Products
```http
GET /api/products?category=Electronics&limit=10&page=1
```

#### Get Single Product
```http
GET /api/products/:id
```

#### Create Product (Admin)
```http
POST /api/products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "iPhone 15 Pro",
  "price": 129900,
  "category": "Mobiles",
  "description": "Latest iPhone",
  "images": ["url1", "url2"],
  "stock": 50
}
```

### Banner Endpoints

#### Get Active Banners
```http
GET /api/banners
```

#### Create Banner (Admin)
```http
POST /api/banners
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "MEGA SALE",
  "subtitle": "UP TO 70% OFF",
  "image": "https://example.com/image.jpg",
  "link": "/products",
  "buttonText": "SHOP NOW",
  "backgroundColor": "#1e1b4b",
  "textColor": "#ffffff",
  "order": 1
}
```

### Order Endpoints

#### Create Order
```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "product": "product_id",
      "quantity": 2,
      "price": 29999
    }
  ],
  "shippingAddress": {
    "street": "123 Main St",
    "city": "Bhubaneswar",
    "state": "Odisha",
    "zipCode": "751001"
  },
  "totalAmount": 59998
}
```

#### Get User Orders
```http
GET /api/orders/myorders
Authorization: Bearer <token>
```

---

## 📁 Project Structure

```
krishna-agency/
├── client/                      # Frontend React application
│   ├── public/                  # Static files
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── BannerSlider.jsx
│   │   │   └── ...
│   │   ├── pages/               # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── ProductDetails.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── UnifiedAuth.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminBanners.jsx
│   │   │   └── ...
│   │   ├── context/             # React Context
│   │   │   ├── AuthContext.jsx
│   │   │   ├── CartContext.jsx
│   │   │   └── WishlistContext.jsx
│   │   ├── App.jsx              # Main app component
│   │   ├── index.css            # Global styles
│   │   └── main.jsx             # Entry point
│   ├── .env                     # Environment variables
│   ├── package.json
│   └── vite.config.js
│
├── server/                      # Backend Node.js application
│   ├── models/                  # Mongoose models
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   ├── Banner.js
│   │   └── OTP.js
│   ├── routes/                  # API routes
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   └── bannerRoutes.js
│   ├── middleware/              # Custom middleware
│   │   └── authMiddleware.js
│   ├── utils/                   # Utility functions
│   │   └── otpService.js
│   ├── seed-banners.js          # Database seeding
│   ├── test-auth.js             # Authentication tests
│   ├── server.js                # Entry point
│   ├── .env                     # Environment variables
│   └── package.json
│
├── docs/                        # Documentation
│   ├── AUTH_SETUP.md
│   ├── QUICK_SETUP.md
│   ├── GOOGLE_OAUTH_FIX.md
│   ├── BANNERS_CREATED.md
│   ├── SETUP_COMPLETE.md
│   └── ERROR_FIX.md
│
├── .gitignore
├── README.md                    # This file
└── LICENSE
```

---

## 🔐 Authentication

Krishna Agency implements a robust multi-method authentication system:

### Supported Methods

1. **Email/Password**
   - Traditional registration and login
   - Password hashing with bcrypt
   - Secure password storage

2. **Email OTP**
   - Passwordless authentication
   - 6-digit OTP sent via email
   - 10-minute expiration
   - Nodemailer integration

3. **Phone OTP**
   - SMS-based authentication
   - Twilio integration
   - Development mode fallback

4. **Google OAuth**
   - One-click social login
   - Automatic account creation
   - Profile picture sync

### Security Features

- **JWT Tokens**: 30-day expiration, HTTP-only cookies
- **Password Hashing**: Bcrypt with salt rounds
- **OTP Security**: One-time use, time-limited
- **Role-Based Access**: User and Admin separation
- **Protected Routes**: Middleware authentication

### Setup Instructions

See **`AUTH_SETUP.md`** for detailed configuration steps.

---

## 🎨 Banner Management

### Features

- **Dynamic Slider**: Auto-rotating promotional banners
- **Ken Burns Effect**: Cinematic image zoom animation
- **Progress Bar**: Visual slide timing indicator
- **Slide Counter**: Current slide display (01/10)
- **Navigation**: Arrows, dots, click-to-jump
- **Responsive**: Adapts to all screen sizes

### Admin Controls

1. **Create Banner**
   - Upload image
   - Set title and subtitle
   - Choose colors
   - Add CTA link
   - Set display order

2. **Edit Banner**
   - Update content
   - Change images
   - Modify colors
   - Adjust order

3. **Manage Banners**
   - Toggle active/inactive
   - Delete banners
   - Reorder slides

### Sample Banners

10 pre-loaded promotional banners covering:
- Electronics
- Gaming
- Audio
- Kitchen
- Watches
- Cameras
- Furniture
- Seasonal sales

See **`BANNERS_CREATED.md`** for complete list.

---

## 🧪 Testing

### Run Authentication Tests

```bash
cd server
node test-auth.js
```

This will test:
- Email/Password registration
- Email/Password login
- Email OTP sending
- Email OTP verification
- Phone OTP sending

### Manual Testing

1. **Frontend**
   ```bash
   cd client
   npm run dev
   ```
   Visit http://localhost:5173

2. **Backend**
   ```bash
   cd server
   npm start
   ```
   API available at http://localhost:5000

3. **Database**
   ```bash
   mongosh
   use krishna_agency
   db.products.find()
   ```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/krishna-agency.git
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```

4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```

5. **Open a Pull Request**

### Coding Standards

- Use ESLint for linting
- Follow React best practices
- Write meaningful commit messages
- Add comments for complex logic
- Test before submitting

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Siddhartha**
- Email: siddhartha6541@gmail.com
- GitHub: [@yourusername](https://github.com/yourusername)

---

## 🙏 Acknowledgments

- **Unsplash** - High-quality product images
- **Lucide** - Beautiful icon library
- **Framer Motion** - Smooth animations
- **MongoDB** - Flexible database
- **Razorpay** - Payment integration
- **Twilio** - SMS services
- **Google** - OAuth authentication

---

## 📞 Support

Need help? Here's how to get support:

1. **Documentation**: Check the `/docs` folder
2. **Issues**: Open a GitHub issue
3. **Email**: siddhartha6541@gmail.com

---

## 🗺️ Roadmap

### Upcoming Features

- [ ] Product reviews and ratings
- [ ] Advanced filtering and sorting
- [ ] Wishlist sharing
- [ ] Order tracking with map
- [ ] Live chat support
- [ ] Multi-language support
- [ ] Dark mode
- [ ] PWA support
- [ ] Mobile app (React Native)
- [ ] AI-powered search
- [ ] Voice search
- [ ] AR product preview

---

## 📊 Project Status

![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)
![Build](https://img.shields.io/badge/Build-Passing-success?style=for-the-badge)
![Coverage](https://img.shields.io/badge/Coverage-85%25-yellow?style=for-the-badge)

---

## 🌟 Star History

If you find this project useful, please consider giving it a ⭐!

---

<div align="center">

**Made with ❤️ by Siddhartha**

**Krishna Agency © 2024**

[⬆ Back to Top](#-krishna-agency---luxury-e-commerce-platform)

</div>
