import React from 'react';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useShop, type Product } from '../context/ShopContext';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onViewProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({ isOpen, onClose, onViewProduct }) => {
  const {
    wishlist,
    products,
    toggleWishlist,
    addToCart
  } = useShop();

  // Find products that are in the wishlist
  const wishlistItems = products.filter((p) => wishlist.includes(p.id));

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    const defaultColor = product.colors[0] || 'Default';
    addToCart(product, 1, defaultColor);
  };

  const handleRemove = (e: React.MouseEvent, productId: string) => {
    e.stopPropagation();
    toggleWishlist(productId);
  };

  return (
    <div className={`drawer-backdrop ${isOpen ? 'active' : ''}`} onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="drawer-header">
          <h3 className="drawer-title">
            <Heart size={20} fill="currentColor" style={{ color: 'red' }} /> WISHLIST
          </h3>
          <button className="drawer-close-btn" onClick={onClose} aria-label="Close wishlist">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="drawer-content">
          {wishlistItems.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', gap: '16px' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--bg-surface-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                <Heart size={28} />
              </div>
              <div>
                <h4 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>Wishlist is empty</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Tap the heart icons on products to add items to your wishlist.</p>
              </div>
              <button 
                onClick={onClose}
                className="btn-secondary"
                style={{ marginTop: '12px', width: 'auto', padding: '10px 24px' }}
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <div>
              {wishlistItems.map((product) => (
                <div 
                  key={product.id} 
                  className="cart-item" 
                  onClick={() => { onClose(); onViewProduct(product); }}
                  style={{ cursor: 'pointer' }}
                >
                  <img src={product.image} alt={product.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <div>
                      <h4 className="cart-item-name">{product.name}</h4>
                      <p className="cart-item-meta" style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-color)' }}>
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                    
                    <div className="cart-item-controls" style={{ marginTop: '12px' }}>
                      {/* Add to Cart */}
                      <button
                        onClick={(e) => handleQuickAdd(e, product)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '12px',
                          fontWeight: 700,
                          color: 'var(--text-inverse)',
                          background: 'var(--primary-color)',
                          padding: '6px 12px',
                          borderRadius: 'var(--radius-sm)'
                        }}
                      >
                        <ShoppingCart size={12} /> Add
                      </button>

                      {/* Remove Button */}
                      <button 
                        className="cart-item-remove"
                        onClick={(e) => handleRemove(e, product.id)}
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
