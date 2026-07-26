import React, { useState, useEffect } from 'react';
import { X, Heart, Star, ShoppingCart, Plus, Minus, Info } from 'lucide-react';
import { useShop, type Product } from '../context/ShopContext';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Reset selected color and quantity when product changes
  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0] || '');
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const isFavorite = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
    onClose();
  };

  const incrementQty = () => setQuantity((prev) => prev + 1);
  const decrementQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  // Render stars based on rating
  const renderStars = (rating: number) => {
    const stars = [];
    const floor = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= floor) {
        stars.push(<Star key={i} size={14} fill="currentColor" stroke="currentColor" />);
      } else {
        stars.push(<Star key={i} size={14} stroke="currentColor" />);
      }
    }
    return stars;
  };

  return (
    <div className={`modal-backdrop active`} onClick={onClose}>
      <div className="modal-wrapper animate-scale-up" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="product-detail-grid">
          {/* Left Column: Image */}
          <div className="product-detail-gallery">
            <img src={product.image} alt={product.name} />
          </div>

          {/* Right Column: Details */}
          <div className="product-detail-info">
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
              {product.category}
            </span>
            <h2 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-color)', marginBottom: '12px', lineHeight: 1.2 }}>
              {product.name}
            </h2>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', color: 'var(--accent-color)' }}>
                {renderStars(product.rating)}
              </div>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>
                {product.rating} ({product.reviewsCount} verified reviews)
              </span>
            </div>

            {/* Price */}
            <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--text-color)', marginBottom: '24px' }}>
              ${product.price.toFixed(2)}
            </div>

            {/* Description */}
            <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '28px' }}>
              {product.description}
            </p>

            {/* Specs List */}
            <div style={{ marginBottom: '28px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-color)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                <Info size={16} /> SPECIFICATIONS
              </h4>
              <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                {product.specs.map((spec, idx) => (
                  <li 
                    key={idx} 
                    style={{ 
                      fontSize: '13px', 
                      color: 'var(--text-muted)', 
                      padding: '4px 0', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px' 
                    }}
                  >
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-color)' }}></span>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            {/* Color Selector */}
            <div style={{ marginBottom: '28px' }}>
              <h4 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-color)', marginBottom: '12px' }}>CHOOSE COLOR</h4>
              <div style={{ display: 'flex', gap: '10px' }}>
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '12px',
                      fontWeight: 600,
                      background: selectedColor === color ? 'var(--primary-color)' : 'var(--bg-surface-elevated)',
                      color: selectedColor === color ? 'var(--text-inverse)' : 'var(--text-color)',
                      border: selectedColor === color ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
                      transition: 'all 0.2s'
                    }}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector + Actions */}
            <div style={{ display: 'flex', gap: '16px', marginTop: 'auto', flexWrap: 'wrap' }}>
              {/* Qty */}
              <div 
                className="quantity-selector" 
                style={{ 
                  height: '52px', 
                  padding: '0 8px', 
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-surface-elevated)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <button className="quantity-btn" onClick={decrementQty} style={{ width: '36px', height: '36px' }}>
                  <Minus size={14} />
                </button>
                <span className="quantity-val" style={{ width: '40px', fontSize: '15px' }}>{quantity}</span>
                <button className="quantity-btn" onClick={incrementQty} style={{ width: '36px', height: '36px' }}>
                  <Plus size={14} />
                </button>
              </div>

              {/* Add to Cart */}
              <button 
                onClick={handleAddToCart} 
                className="btn-primary"
                style={{ flexGrow: 1, height: '52px' }}
              >
                <ShoppingCart size={16} /> Add to Cart
              </button>

              {/* Favorite */}
              <button
                onClick={() => toggleWishlist(product.id)}
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  background: isFavorite ? 'var(--bg-surface-elevated)' : 'transparent',
                  color: isFavorite ? 'red' : 'var(--text-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.2s, color 0.2s'
                }}
                aria-label="Toggle wishlist"
              >
                <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
