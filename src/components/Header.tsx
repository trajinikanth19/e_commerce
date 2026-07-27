import React, { useState } from 'react';
import { ShoppingBag, Heart, Sun, Moon, Search, Package } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useShop } from '../context/ShopContext';

interface HeaderProps {
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenOrders: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenCart, onOpenWishlist, onOpenOrders }) => {
  const { theme, toggleTheme } = useTheme();
  const { searchQuery, setSearchQuery, getCartCount, wishlist, setCategoryFilter, orders } = useShop();
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <header className="glass-header">
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
        {/* Brand Logo */}
        <div 
          onClick={() => { setCategoryFilter('All'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <span style={{ fontSize: '24px', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase' }}>
            Aether<span style={{ color: 'var(--accent-color)' }}>Market</span>
          </span>
        </div>

        {/* Quick Nav Links */}
        <nav style={{ display: 'flex', gap: '32px', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          <span onClick={() => setCategoryFilter('All')} style={{ cursor: 'pointer', color: 'var(--text-color)', transition: 'color 0.2s' }}>All</span>
          <span onClick={() => setCategoryFilter('Electronics')} style={{ cursor: 'pointer', color: 'var(--text-color)', transition: 'color 0.2s' }}>Electronics</span>
          <span onClick={() => setCategoryFilter('Fashion')} style={{ cursor: 'pointer', color: 'var(--text-color)', transition: 'color 0.2s' }}>Fashion</span>
          <span onClick={() => setCategoryFilter('Accessories')} style={{ cursor: 'pointer', color: 'var(--text-color)', transition: 'color 0.2s' }}>Accessories</span>
          <span onClick={() => setCategoryFilter('Home')} style={{ cursor: 'pointer', color: 'var(--text-color)', transition: 'color 0.2s' }}>Home</span>
        </nav>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Search Box */}
          <div 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              background: 'var(--bg-surface-elevated)', 
              padding: '8px 16px', 
              borderRadius: 'var(--radius-full)', 
              border: isSearchFocused ? '1px solid var(--border-focus)' : '1px solid var(--border-color)',
              width: isSearchFocused ? '240px' : '180px',
              transition: 'width var(--transition-fast), border-color var(--transition-fast)'
            }}
          >
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search acoustics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-color)',
                fontSize: '13px',
                width: '100%',
                outline: 'none'
              }}
            />
          </div>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: 'var(--radius-full)', 
              display: 'flex', 
              alignItems: 'center', 
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-color)',
              justifyContent: 'center',
              color: 'var(--text-color)',
              transition: 'transform 0.2s'
            }}
            className="header-action-btn"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Order History Trigger */}
          <button 
            onClick={onOpenOrders}
            style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: 'var(--radius-full)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-color)',
              position: 'relative'
            }}
            className="header-action-btn"
            aria-label="Open orders history"
          >
            <Package size={18} />
            {orders.length > 0 && (
              <span 
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  background: 'var(--primary-color)',
                  color: 'var(--text-inverse)',
                  fontSize: '10px',
                  fontWeight: 700,
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid var(--bg-surface)'
                }}
              >
                {orders.length}
              </span>
            )}
          </button>

          {/* Wishlist Trigger */}
          <button 
            onClick={onOpenWishlist}
            style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: 'var(--radius-full)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-color)',
              position: 'relative'
            }}
            className="header-action-btn"
          >
            <Heart size={18} />
            {wishlist.length > 0 && (
              <span 
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  background: 'red',
                  color: 'white',
                  fontSize: '10px',
                  fontWeight: 700,
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid var(--bg-surface)'
                }}
              >
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Trigger */}
          <button 
            onClick={onOpenCart}
            style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: 'var(--radius-full)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              background: 'var(--primary-color)',
              border: 'none',
              color: 'var(--text-inverse)',
              position: 'relative'
            }}
            className="header-action-btn"
          >
            <ShoppingBag size={18} />
            {getCartCount() > 0 && (
              <span 
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  background: 'var(--badge-cart-bg)',
                  color: 'var(--badge-cart-text)',
                  fontSize: '10px',
                  fontWeight: 700,
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid var(--bg-surface)'
                }}
              >
                {getCartCount()}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Basic Inline Styles for hover effects */}
      <style>{`
        .header-action-btn {
          transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s;
        }
        .header-action-btn:hover {
          transform: translateY(-2px);
        }
        nav span {
          position: relative;
        }
        nav span::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: var(--accent-color);
          transition: width 0.3s;
        }
        nav span:hover {
          color: var(--accent-color) !important;
        }
        nav span:hover::after {
          width: 100%;
        }
      `}</style>
    </header>
  );
};
