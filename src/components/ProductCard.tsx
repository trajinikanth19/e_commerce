import React from 'react';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useShop, type Product } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  viewMode?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails, viewMode = 'grid' }) => {
  const { addToCart, toggleWishlist, isInWishlist, toggleCompare, isInCompare } = useShop();

  const isFavorite = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Quick Add defaults to the first available color option
    const defaultColor = product.colors[0] || 'Default';
    addToCart(product, 1, defaultColor);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  // Render stars based on rating
  const renderStars = (rating: number) => {
    const stars = [];
    const floor = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= floor) {
        stars.push(<Star key={i} size={13} fill="currentColor" stroke="currentColor" />);
      } else {
        stars.push(<Star key={i} size={13} stroke="currentColor" />);
      }
    }
    return stars;
  };

  return (
    <div 
      className={`product-card ${viewMode === 'list' ? 'list-layout' : ''} animate-fade-in`} 
      onClick={() => onViewDetails(product)}
      style={{ cursor: 'pointer' }}
    >
      {/* Product Tag Badge */}
      {product.tag && (
        <span className="product-tag">{product.tag}</span>
      )}

      {/* Wishlist Button */}
      <button 
        onClick={handleWishlistToggle}
        className={`product-wishlist-btn ${isFavorite ? 'active' : ''}`}
        aria-label="Toggle wishlist"
      >
        <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>

      {/* Product Image */}
      <div className="product-image-container">
        <img 
          className="product-image" 
          src={product.image} 
          alt={product.name} 
          loading="lazy"
        />
      </div>

      {/* Product Info details */}
      <div className="product-info">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
          <span className="product-category">{product.category}</span>
          <label 
            className="compare-checkbox-container" 
            onClick={(e) => e.stopPropagation()}
            style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', cursor: 'pointer' }}
          >
            <input 
              type="checkbox" 
              checked={isCompared}
              onChange={() => toggleCompare(product)}
              style={{ cursor: 'pointer' }}
            />
            Compare
          </label>
        </div>
        <h3 className="product-title">{product.name}</h3>
        
        {/* Rating */}
        <div className="product-rating">
          <div className="product-rating-stars">
            {renderStars(product.rating)}
          </div>
          <span className="product-rating-val">({product.reviewsCount})</span>
        </div>

        {/* Description (List view only) */}
        {viewMode === 'list' && (
          <p className="product-description">
            {product.description}
          </p>
        )}

        {/* Footer: Price + Quick Add */}
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button 
            onClick={handleQuickAdd}
            className="product-add-cart-btn"
            aria-label="Add to cart"
          >
            <ShoppingCart size={14} /> Add
          </button>
        </div>
      </div>
    </div>
  );
};
