import React, { useState, useRef } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { ShopProvider, useShop, type Product } from './context/ShopContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Filters } from './components/Filters';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { Checkout } from './components/Checkout';
import { OrderHistoryDrawer } from './components/OrderHistoryDrawer';
import { CompareDrawer } from './components/CompareDrawer';
import { AlertCircle, LayoutGrid, List } from 'lucide-react';

const AppContent: React.FC = () => {
  const { filteredProducts, products } = useShop();
  
  // Modal & Drawer visibility states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const shopCatalogRef = useRef<HTMLDivElement>(null);

  // Find the flagship product (Aether Over-Ear ANC with ID 1)
  const flagship = products.find((p) => p.id === '1') || products[0];

  const handleExplore = () => {
    shopCatalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Navigation Header */}
      <Header 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenWishlist={() => setIsWishlistOpen(true)} 
        onOpenOrders={() => setIsOrdersOpen(true)}
      />

      {/* Hero Banner Showcase */}
      <Hero 
        flagshipProduct={flagship} 
        onExplore={handleExplore} 
        onViewProduct={handleViewProduct} 
      />

      {/* Main Content Catalog */}
      <main className="container" ref={shopCatalogRef} style={{ flexGrow: 1, paddingBottom: '80px', scrollMarginTop: '80px' }}>
        {/* Category & Sorting Filters */}
        <Filters />

        {/* Layout View Toggles */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginBottom: '24px' }}>
          <button
            onClick={() => setViewMode('grid')}
            style={{
              padding: '8px 16px',
              borderRadius: 'var(--radius-sm)',
              background: viewMode === 'grid' ? 'var(--primary-color)' : 'transparent',
              color: viewMode === 'grid' ? 'var(--text-inverse)' : 'var(--text-color)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '13px',
              fontWeight: 600
            }}
          >
            <LayoutGrid size={14} /> Grid
          </button>
          <button
            onClick={() => setViewMode('list')}
            style={{
              padding: '8px 16px',
              borderRadius: 'var(--radius-sm)',
              background: viewMode === 'list' ? 'var(--primary-color)' : 'transparent',
              color: viewMode === 'list' ? 'var(--text-inverse)' : 'var(--text-color)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '13px',
              fontWeight: 600
            }}
          >
            <List size={14} /> Row View
          </button>
        </div>

        {/* Product Grid / Row Catalog */}
        {filteredProducts.length > 0 ? (
          <div className={viewMode === 'grid' ? "grid-products" : "list-products"}>
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onViewDetails={handleViewProduct} 
                viewMode={viewMode}
              />
            ))}
          </div>
        ) : (
          <div 
            className="glass-panel animate-fade-in"
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center', 
              padding: '60px 20px', 
              textAlign: 'center',
              gap: '16px',
              border: '1px solid var(--border-color)',
              marginTop: '40px'
            }}
          >
            <AlertCircle size={40} style={{ color: 'var(--accent-color)' }} />
            <div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>No acoustics found</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', maxWidth: '400px' }}>
                We couldn't find any products matching your filters or search query. Try resetting filters to view all audio gear.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer Design */}
      <footer 
        style={{ 
          background: 'var(--bg-surface-elevated)', 
          borderTop: '1px solid var(--border-color)', 
          padding: '64px 0 32px',
          color: 'var(--text-color)'
        }}
      >
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '48px', marginBottom: '48px' }}>
            {/* Branding column */}
            <div>
              <span style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                Aether<span style={{ color: 'var(--accent-color)' }}>Market</span>
              </span>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '20px' }}>
                Curating premium consumer tech, designer apparel, luxury fashion accessories, and modern home essentials for refined modern living.
              </p>
            </div>

            {/* Links column */}
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '20px' }}>Shop Collection</h4>
              <ul style={{ listStyleType: 'none', paddingLeft: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px', fontWeight: 600 }}>
                <li><a href="#shop-catalog" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }} className="footer-link">Electronics & Tech</a></li>
                <li><a href="#shop-catalog" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }} className="footer-link">Designer Apparel</a></li>
                <li><a href="#shop-catalog" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }} className="footer-link">Fashion Accessories</a></li>
                <li><a href="#shop-catalog" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }} className="footer-link">Home & Lifestyle</a></li>
              </ul>
            </div>

            {/* Support column */}
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '20px' }}>Company & Support</h4>
              <ul style={{ listStyleType: 'none', paddingLeft: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px', fontWeight: 600 }}>
                <li><span style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>Track Your Order</span></li>
                <li><span style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>Return Policy</span></li>
                <li><span style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>Shipping & Delivery</span></li>
                <li><span style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>Store Locations</span></li>
              </ul>
            </div>

            {/* Newsletter Column */}
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '20px' }}>JOIN THE CLUB</h4>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px', lineHeight: 1.5 }}>
                Subscribe to receive early access to new releases, laboratory reports, and private sales events.
              </p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  style={{
                    flexGrow: 1,
                    padding: '10px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-surface)',
                    color: 'var(--text-color)',
                    fontSize: '13px'
                  }}
                />
                <button 
                  onClick={() => alert('Welcome to Aether Audio. Premium sound awaits.')}
                  className="btn-secondary"
                  style={{ width: 'auto', padding: '0 20px', borderRadius: 'var(--radius-sm)', fontSize: '13px', background: 'var(--primary-color)', color: 'var(--text-inverse)', border: 'none' }}
                >
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Copyright section */}
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '32px', fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500 }}>
            <span>© {new Date().getFullYear()} Aether Audio Inc. All rights reserved.</span>
            <div style={{ display: 'flex', gap: '24px' }}>
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      {/* OVERLAY DRAWERS AND MODALS */}
      
      {/* Product Detail Dialog */}
      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        onSelectProduct={handleViewProduct}
      />

      {/* Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer 
        isOpen={isWishlistOpen} 
        onClose={() => setIsWishlistOpen(false)} 
        onViewProduct={handleViewProduct}
      />

      {/* Checkout Wizard */}
      <Checkout 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
      />

      {/* Order History Drawer */}
      <OrderHistoryDrawer 
        isOpen={isOrdersOpen} 
        onClose={() => setIsOrdersOpen(false)} 
      />

      {/* Product Comparison Floating Bar & Overlay Modal */}
      <CompareDrawer />
      
      <style>{`
        .footer-link:hover {
          color: var(--accent-color) !important;
        }
      `}</style>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <ShopProvider>
        <AppContent />
      </ShopProvider>
    </ThemeProvider>
  );
}

export default App;
