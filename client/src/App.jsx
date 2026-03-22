import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { CompareProvider } from './context/CompareContext';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import Compare from './pages/Compare';
import GiftCards from './pages/GiftCards';
import Membership from './pages/Membership';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import OrderDetails from './pages/OrderDetails';
import Legacy from './pages/Legacy';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminBanners from './pages/AdminBanners';
import UnifiedAuth from './pages/UnifiedAuth';
import ResetPassword from './pages/ResetPassword';
import LiveSupportSentinel from './components/LiveSupportSentinel';
import HelpCenter from './pages/HelpCenter';
import ShippingPolicy from './pages/ShippingPolicy';
import FAQ from './pages/FAQ';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import Cookies from './pages/Cookies';
import TechSeries from './pages/TechSeries';
import LivingSpaces from './pages/LivingSpaces';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <CompareProvider>
            <Router>
              <div className="app-container" style={{ background: 'var(--bg-dark)', minHeight: '100vh' }}>
                <Navbar />
                <main style={{ minHeight: 'calc(100vh - 400px)' }}>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/product/:id" element={<ProductDetails />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/compare" element={<Compare />} />
                    <Route path="/gift-cards" element={<GiftCards />} />
                    <Route path="/membership" element={<Membership />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/login" element={<UnifiedAuth />} />
                    <Route path="/register" element={<UnifiedAuth />} />
                    <Route path="/reset-password/:token" element={<ResetPassword />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/order/:id" element={<OrderDetails />} />
                    <Route path="/legacy" element={<Legacy />} />
                    <Route path="/admin-auth" element={<UnifiedAuth isAdmin={true} />} />
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                    <Route path="/admin/banners" element={<AdminBanners />} />

                    {/* EXPANDED FOOTER ROUTES */}
                    <Route path="/help" element={<HelpCenter />} />
                    <Route path="/shipping" element={<ShippingPolicy />} />
                    <Route path="/faq" element={<FAQ />} />
                    <Route path="/privacy" element={<PrivacyPolicy />} />
                    <Route path="/terms" element={<Terms />} />
                    <Route path="/cookies" element={<Cookies />} />

                    {/* NEW LANDING PAGES */}
                    <Route path="/tech-series" element={<TechSeries />} />
                    <Route path="/living-spaces" element={<LivingSpaces />} />
                    <Route path="*" element={<div style={{ padding: '200px 5%', textAlign: 'center' }}><h2>404 | EXQUISITE ERROR</h2><p>This path does not exist in our curation.</p></div>} />
                  </Routes>
                </main>
                <LiveSupportSentinel />
                <Footer />
              </div>
            </Router>
          </CompareProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
