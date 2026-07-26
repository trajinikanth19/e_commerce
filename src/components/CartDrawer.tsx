import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, onCheckout }) => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    getDiscountedTotal,
    appliedDiscount,
    applyPromoCode,
    removePromoCode
  } = useShop();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ success: boolean; message: string } | null>(null);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.success) {
      setPromoInput('');
    }
  };

  const handleRemovePromo = () => {
    removePromoCode();
    setPromoFeedback(null);
  };

  const totalBeforeDiscount = getCartTotal();
  const totalAfterDiscount = getDiscountedTotal();
  const discountAmount = totalBeforeDiscount - totalAfterDiscount;

  return (
    <div className={`drawer-backdrop ${isOpen ? 'active' : ''}`} onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="drawer-header">
          <h3 className="drawer-title">
            <ShoppingBag size={20} /> YOUR BAG
          </h3>
          <button className="drawer-close-btn" onClick={onClose} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="drawer-content">
          {cart.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', gap: '16px' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--bg-surface-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                <ShoppingBag size={28} />
              </div>
              <div>
                <h4 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>Your bag is empty</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Looks like you haven't added any premium acoustics to your bag yet.</p>
              </div>
              <button 
                onClick={onClose}
                className="btn-secondary"
                style={{ marginTop: '12px', width: 'auto', padding: '10px 24px' }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div>
              {cart.map((item) => (
                <div key={`${item.product.id}-${item.selectedColor}`} className="cart-item">
                  <img src={item.product.image} alt={item.product.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <div>
                      <h4 className="cart-item-name">{item.product.name}</h4>
                      <p className="cart-item-meta">Color: {item.selectedColor}</p>
                    </div>
                    
                    <div className="cart-item-controls">
                      {/* Qty Selector */}
                      <div className="quantity-selector">
                        <button 
                          className="quantity-btn" 
                          onClick={() => updateQuantity(item.product.id, item.selectedColor, item.quantity - 1)}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="quantity-val">{item.quantity}</span>
                        <button 
                          className="quantity-btn" 
                          onClick={() => updateQuantity(item.product.id, item.selectedColor, item.quantity + 1)}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button 
                        className="cart-item-remove"
                        onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                      >
                        <Trash2 size={13} /> Remove
                      </button>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="cart-item-price">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="drawer-footer">
            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              <input
                type="text"
                placeholder="Promo code (e.g. WELCOME10)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                style={{
                  flexGrow: 1,
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-surface)',
                  color: 'var(--text-color)',
                  fontSize: '13px'
                }}
              />
              <button 
                type="submit"
                className="btn-secondary"
                style={{ width: 'auto', padding: '0 16px', borderRadius: 'var(--radius-sm)', fontSize: '13px' }}
              >
                Apply
              </button>
            </form>

            {/* Promo Code Feedback */}
            {promoFeedback && (
              <p style={{ fontSize: '12px', fontWeight: 600, color: promoFeedback.success ? 'green' : 'red', margin: '-12px 0 16px' }}>
                {promoFeedback.message}
              </p>
            )}

            {/* Applied Promo Code Tag */}
            {appliedDiscount && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--accent-light)', border: '1px solid var(--accent-color)', padding: '8px 12px', borderRadius: 'var(--radius-sm)', marginBottom: '16px' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent-color)' }}>
                  PROMO: {appliedDiscount.code} ({appliedDiscount.percentage}% OFF)
                </span>
                <button 
                  onClick={handleRemovePromo}
                  style={{ display: 'flex', alignItems: 'center', color: 'var(--accent-color)', background: 'none', border: 'none' }}
                >
                  <X size={14} />
                </button>
              </div>
            )}

            {/* Calculations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: 'var(--text-muted)' }}>
                <span>Subtotal</span>
                <span>${totalBeforeDiscount.toFixed(2)}</span>
              </div>
              {appliedDiscount && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: 'green', fontWeight: 600 }}>
                  <span>Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: 'var(--text-muted)' }}>
                <span>Shipping</span>
                <span>Complimentary</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 800, color: 'var(--text-color)', paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
                <span>Total</span>
                <span>${totalAfterDiscount.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button 
              onClick={() => { onClose(); onCheckout(); }} 
              className="btn-primary"
              style={{ height: '52px' }}
            >
              Proceed to Checkout <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
