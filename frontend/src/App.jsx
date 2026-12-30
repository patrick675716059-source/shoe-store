import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { CartProvider, useCart } from './CartContext';
import Home from './components/Home';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Checkout from './components/Checkout';

function Navigation() {
  const location = useLocation();
  const { cartCount } = useCart();
  const isActive = (path) => location.pathname === path ? 'text-accent' : 'hover:text-accent';

  return (
    <nav className="bg-primary text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold">👟</span>
            <span className="text-xl font-bold">SneakerStore</span>
          </Link>
          <div className="flex items-center space-x-6">
            <Link to="/" className={`transition ${isActive('/')}`}>
              Accueil
            </Link>
            <Link to="/cart" className={`relative transition ${isActive('/cart')}`}>
              Panier
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>
          <footer className="bg-primary text-white mt-16 py-8">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <p className="text-gray-400">© 2024 SneakerStore. Tous droits réservés.</p>
            </div>
          </footer>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
