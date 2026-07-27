import React, { useState, useEffect } from 'react';
import { X, Heart, Star, ShoppingCart, Plus, Minus, Scale } from 'lucide-react';
import { useShop, type Product } from '../context/ShopContext';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onSelectProduct?: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onSelectProduct }) => {
  const { products, addToCart, toggleWishlist, isInWishlist, toggleCompare, isInCompare, addReview } = useShop();
  
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews'>('specs');

  // Review Form state
  const [reviewerName, setReviewerName] = useState('');
  const [ratingInput, setRatingInput] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  // Find latest product data from context to ensure real-time review updates
  const activeProduct = products.find((p) => p.id === product?.id) || product;

  // Reset states when product changes
  useEffect(() => {
    if (activeProduct) {
      setSelectedColor(activeProduct.colors[0] || '');
      setQuantity(1);
      setActiveTab('specs');
      setReviewerName('');
      setRatingInput(5);
      setComment('');
      setReviewError('');
    }
  }, [product]);

  if (!product || !activeProduct) return null;

  const isFavorite = isInWishlist(activeProduct.id);
  const isCompared = isInCompare(activeProduct.id);

  const handleAddToCart = () => {
    addToCart(activeProduct, quantity, selectedColor);
    onClose();
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !comment.trim()) {
      setReviewError('Please fill out both your name and review comment.');
      return;
    }
    addReview(activeProduct.id, reviewerName, ratingInput, comment);
    setReviewerName('');
    setComment('');
    setRatingInput(5);
    setReviewError('');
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
            <img src={activeProduct.image} alt={activeProduct.name} />
          </div>

          {/* Right Column: Details */}
          <div className="product-detail-info">
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
              {activeProduct.category}
            </span>
            <h2 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-color)', marginBottom: '12px', lineHeight: 1.2 }}>
              {activeProduct.name}
            </h2>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', color: 'var(--accent-color)' }}>
                {renderStars(activeProduct.rating)}
              </div>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>
                {activeProduct.rating} ({activeProduct.reviewsCount} verified reviews)
              </span>
            </div>

            {/* Price */}
            <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--text-color)', marginBottom: '24px' }}>
              ${activeProduct.price.toFixed(2)}
            </div>

            {/* Description */}
            <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '28px' }}>
              {activeProduct.description}
            </p>

            {/* Tabbed Info & Reviews */}
            <div className="modal-tabs">
              <button 
                className={`modal-tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
                onClick={() => setActiveTab('specs')}
              >
                Specifications
              </button>
              <button 
                className={`modal-tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                Reviews ({activeProduct.reviewsList?.length || 0})
              </button>
            </div>

            {activeTab === 'specs' ? (
              <div style={{ marginBottom: '28px' }}>
                <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                  {activeProduct.specs.map((spec, idx) => (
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
            ) : (
              <div className="reviews-layout" style={{ marginBottom: '28px' }}>
                {/* Left: Star Distribution Summary */}
                <div className="rating-summary">
                  <div className="rating-summary-num">{activeProduct.rating}</div>
                  <div className="rating-summary-stars">
                    {renderStars(activeProduct.rating)}
                  </div>
                  <div className="rating-summary-count">{activeProduct.reviewsCount} reviews</div>
                  
                  {/* Distribution bars */}
                  <div className="rating-bars">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const reviews = activeProduct.reviewsList || [];
                      const starCount = reviews.filter(r => Math.round(r.rating) === stars).length;
                      const percentage = reviews.length > 0 ? (starCount / reviews.length) * 100 : 0;
                      return (
                        <div key={stars} className="rating-bar-row">
                          <span>{stars}★</span>
                          <div className="rating-bar">
                            <div className="rating-bar-fill" style={{ width: `${percentage}%` }}></div>
                          </div>
                          <span>{starCount}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Reviews List & Write Review Form */}
                <div>
                  <div className="reviews-list">
                    {(activeProduct.reviewsList || []).length === 0 ? (
                      <p style={{ fontSize: '13px', color: 'var(--text-muted)', padding: '20px 0' }}>No reviews yet. Be the first to review this product!</p>
                    ) : (
                      (activeProduct.reviewsList || []).map((review) => (
                        <div key={review.id} className="review-item animate-fade-in">
                          <div className="review-header">
                            <span className="review-item-name">{review.reviewerName}</span>
                            <span className="review-item-date">{review.date}</span>
                          </div>
                          <div className="review-item-stars">
                            {renderStars(review.rating)}
                          </div>
                          <p className="review-comment">{review.comment}</p>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Write a Review Form */}
                  <form onSubmit={handleReviewSubmit} className="review-form">
                    <h4 className="review-form-title" style={{ fontSize: '14px', fontWeight: 700 }}>Write a Review</h4>
                    
                    {reviewError && (
                      <p style={{ color: 'red', fontSize: '12px', marginBottom: '12px', fontWeight: 600 }}>{reviewError}</p>
                    )}

                    <div className="review-stars-input" style={{ display: 'flex', gap: '8px', marginBottom: '16px', alignItems: 'center' }}>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-color)' }}>Rating:</span>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            className={`review-star-btn ${ratingInput >= star ? 'active' : ''}`}
                            onClick={() => setRatingInput(star)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                          >
                            <Star size={14} fill={ratingInput >= star ? 'var(--accent-color)' : 'none'} color="var(--accent-color)" />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: '12px' }}>
                      <label className="form-label" style={{ fontSize: '11px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Name</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Alex Smith"
                        value={reviewerName}
                        onChange={(e) => setReviewerName(e.target.value)}
                        style={{ height: '36px', fontSize: '13px', padding: '8px 12px' }}
                      />
                    </div>

                    <div className="form-group" style={{ marginBottom: '16px' }}>
                      <label className="form-label" style={{ fontSize: '11px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Comment</label>
                      <textarea
                        className="form-control"
                        rows={3}
                        placeholder="Share your thoughts on this product..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        style={{ padding: '8px 12px', height: 'auto', resize: 'vertical', fontFamily: 'inherit', fontSize: '13px' }}
                      />
                    </div>

                    <button type="submit" className="btn-primary" style={{ height: '36px', fontSize: '12px', padding: '0 16px', width: 'auto' }}>
                      Submit Review
                    </button>
                  </form>
                </div>
              </div>
            )}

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

              {/* Compare */}
              <button
                onClick={() => toggleCompare(activeProduct)}
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  background: isCompared ? 'var(--accent-light)' : 'transparent',
                  color: isCompared ? 'var(--accent-color)' : 'var(--text-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.2s, color 0.2s'
                }}
                aria-label="Toggle comparison"
                title="Add to comparison"
              >
                <Scale size={20} />
              </button>

              {/* Favorite */}
              <button
                onClick={() => toggleWishlist(activeProduct.id)}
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

        {/* Recommendations Section */}
        <div className="recommendations-section">
          <h4 className="recommendations-title">You May Also Like</h4>
          <div className="recommendations-grid">
            {products
              .filter((p) => p.category === activeProduct.category && p.id !== activeProduct.id)
              .slice(0, 3)
              .map((p) => (
                <div 
                  key={p.id} 
                  className="mini-product-card" 
                  onClick={() => onSelectProduct?.(p)}
                >
                  <img src={p.image} alt={p.name} />
                  <h5 className="mini-product-card-title">{p.name}</h5>
                  <span className="mini-product-card-price">${p.price.toFixed(2)}</span>
                </div>
              ))}
          </div>
        </div>

      </div>
    </div>
  );
};
