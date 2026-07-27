import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, ArrowLeft, CreditCard, Truck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ShippingForm {
  name: string;
  email: string;
  address: string;
  city: string;
  zip: string;
}

interface PaymentForm {
  cardName: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
}

export const Checkout: React.FC<CheckoutProps> = ({ isOpen, onClose }) => {
  const { getDiscountedTotal, placeOrder } = useShop();

  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
  const [placedOrder, setPlacedOrder] = useState<any | null>(null);

  // Shipping Form State
  const [shipping, setShipping] = useState<ShippingForm>({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: ''
  });
  const [shippingErrors, setShippingErrors] = useState<Partial<ShippingForm>>({});

  // Payment Form State
  const [payment, setPayment] = useState<PaymentForm>({
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });
  const [paymentErrors, setPaymentErrors] = useState<Partial<PaymentForm>>({});

  if (!isOpen) return null;

  const validateShipping = () => {
    const errors: Partial<ShippingForm> = {};
    if (!shipping.name.trim()) errors.name = 'Full name is required';
    if (!shipping.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(shipping.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!shipping.address.trim()) errors.address = 'Address is required';
    if (!shipping.city.trim()) errors.city = 'City is required';
    if (!shipping.zip.trim()) {
      errors.zip = 'Zip code is required';
    } else if (!/^\d{5}(-\d{4})?$/.test(shipping.zip) && !/^[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d$/.test(shipping.zip)) {
      // Basic match for US/Canada zip
      errors.zip = 'Enter a valid Zip/Postal code';
    }

    setShippingErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validatePayment = () => {
    const errors: Partial<PaymentForm> = {};
    if (!payment.cardName.trim()) errors.cardName = 'Name on card is required';
    if (!/^\d{16}$/.test(payment.cardNumber.replace(/\s+/g, ''))) {
      errors.cardNumber = 'Card number must be 16 digits';
    }
    if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(payment.cardExpiry)) {
      errors.cardExpiry = 'Expiry must be in MM/YY format';
    }
    if (!/^\d{3,4}$/.test(payment.cardCvv)) {
      errors.cardCvv = 'CVV must be 3 or 4 digits';
    }

    setPaymentErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateShipping()) {
      setStep(2);
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validatePayment()) {
      // Proceed to success state and place the order
      const newOrder = placeOrder(shipping);
      setPlacedOrder(newOrder);
      setStep(3);
    }
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.slice(0, 2)}/${v.slice(2, 4)}`;
    }
    return v;
  };

  return (
    <div className="modal-backdrop active" onClick={onClose}>
      <div className="modal-wrapper checkout-modal-wrapper animate-scale-up" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="checkout-header">
          <h2 style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '0.5px' }}>SECURE CHECKOUT</h2>
          {step !== 3 && (
            <button className="drawer-close-btn" onClick={onClose} aria-label="Close checkout">
              <X size={20} />
            </button>
          )}
        </div>

        <div className="checkout-content">
          {/* Checkout Steps Tracker */}
          <div className="checkout-steps">
            <div className={`checkout-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
              <div className="checkout-step-num">{step > 1 ? '✓' : '1'}</div>
              <span className="checkout-step-label">Shipping</span>
            </div>
            <div className={`checkout-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
              <div className="checkout-step-num">{step > 2 ? '✓' : '2'}</div>
              <span className="checkout-step-label">Payment</span>
            </div>
            <div className={`checkout-step ${step === 3 ? 'active' : ''}`}>
              <div className="checkout-step-num">3</div>
              <span className="checkout-step-label">Complete</span>
            </div>
          </div>

          {/* STEP 1: SHIPPING */}
          {step === 1 && (
            <form onSubmit={handleShippingSubmit} className="animate-fade-in">
              <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Truck size={18} /> SHIPPING DETAILS
              </h3>
              
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="John Doe"
                  value={shipping.name}
                  onChange={(e) => setShipping({ ...shipping, name: e.target.value })}
                />
                {shippingErrors.name && <span style={{ fontSize: '12px', color: 'red', fontWeight: 500 }}>{shippingErrors.name}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="john@example.com"
                  value={shipping.email}
                  onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                />
                {shippingErrors.email && <span style={{ fontSize: '12px', color: 'red', fontWeight: 500 }}>{shippingErrors.email}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Street Address</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="123 Luxury Lane"
                  value={shipping.address}
                  onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                />
                {shippingErrors.address && <span style={{ fontSize: '12px', color: 'red', fontWeight: 500 }}>{shippingErrors.address}</span>}
              </div>

              <div className="form-row">
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="New York"
                    value={shipping.city}
                    onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                  />
                  {shippingErrors.city && <span style={{ fontSize: '12px', color: 'red', fontWeight: 500 }}>{shippingErrors.city}</span>}
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Zip / Postal Code</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="10001"
                    value={shipping.zip}
                    onChange={(e) => setShipping({ ...shipping, zip: e.target.value })}
                  />
                  {shippingErrors.zip && <span style={{ fontSize: '12px', color: 'red', fontWeight: 500 }}>{shippingErrors.zip}</span>}
                </div>
              </div>

              <div style={{ marginTop: '32px' }}>
                <button type="submit" className="btn-primary" style={{ height: '52px' }}>
                  Proceed to Payment <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: PAYMENT */}
          {step === 2 && (
            <form onSubmit={handlePaymentSubmit} className="animate-fade-in">
              <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CreditCard size={18} /> PAYMENT INFORMATION
              </h3>

              <div className="form-group">
                <label className="form-label">Name on Card</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="John Doe"
                  value={payment.cardName}
                  onChange={(e) => setPayment({ ...payment, cardName: e.target.value })}
                />
                {paymentErrors.cardName && <span style={{ fontSize: '12px', color: 'red', fontWeight: 500 }}>{paymentErrors.cardName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Card Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="0000 0000 0000 0000"
                  value={payment.cardNumber}
                  maxLength={19}
                  onChange={(e) => setPayment({ ...payment, cardNumber: formatCardNumber(e.target.value) })}
                />
                {paymentErrors.cardNumber && <span style={{ fontSize: '12px', color: 'red', fontWeight: 500 }}>{paymentErrors.cardNumber}</span>}
              </div>

              <div className="form-row">
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Expiration Date</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="MM/YY"
                    maxLength={5}
                    value={payment.cardExpiry}
                    onChange={(e) => setPayment({ ...payment, cardExpiry: formatExpiry(e.target.value) })}
                  />
                  {paymentErrors.cardExpiry && <span style={{ fontSize: '12px', color: 'red', fontWeight: 500 }}>{paymentErrors.cardExpiry}</span>}
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">CVV</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="123"
                    maxLength={4}
                    value={payment.cardCvv}
                    onChange={(e) => setPayment({ ...payment, cardCvv: e.target.value.replace(/[^0-9]/g, '') })}
                  />
                  {paymentErrors.cardCvv && <span style={{ fontSize: '12px', color: 'red', fontWeight: 500 }}>{paymentErrors.cardCvv}</span>}
                </div>
              </div>

              {/* Order summary tag */}
              <div 
                style={{ 
                  background: 'var(--bg-surface-elevated)', 
                  border: '1px solid var(--border-color)', 
                  padding: '16px', 
                  borderRadius: 'var(--radius-md)', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  margin: '24px 0' 
                }}
              >
                <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-muted)' }}>Amount to Charge</span>
                <span style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-color)' }}>
                  ${getDiscountedTotal().toFixed(2)}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '16px', marginTop: '32px' }}>
                <button 
                  type="button" 
                  onClick={() => setStep(1)} 
                  className="btn-secondary"
                  style={{ height: '52px', flex: '0 0 100px' }}
                >
                  <ArrowLeft size={16} /> Back
                </button>
                
                <button type="submit" className="btn-primary" style={{ height: '52px', flexGrow: 1 }}>
                  Place Order & Pay
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: SUCCESS */}
          {step === 3 && (
            <div className="success-state animate-scale-up">
              <div className="success-icon-wrapper">
                <CheckCircle2 size={44} />
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '12px', color: 'var(--text-color)' }}>
                ORDER PLACED SUCCESSFULLY!
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--text-muted)', maxWidth: '400px', margin: '0 auto 24px', lineHeight: 1.6 }}>
                Thank you for your purchase, {shipping.name}. We've sent a confirmation email to <strong>{shipping.email}</strong>.
              </p>

              <div 
                style={{ 
                  background: 'var(--bg-surface-elevated)', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: 'var(--radius-md)', 
                  padding: '20px', 
                  maxWidth: '360px', 
                  margin: '0 auto 32px' 
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Order Reference</span>
                  <strong style={{ color: 'var(--text-color)' }}>{placedOrder?.id}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Shipping Method</span>
                  <span style={{ fontWeight: 600 }}>Standard Complimentary</span>
                </div>
              </div>

              <button 
                onClick={() => { 
                  setStep(1); 
                  setPlacedOrder(null); 
                  setShipping({ name: '', email: '', address: '', city: '', zip: '' });
                  setPayment({ cardName: '', cardNumber: '', cardExpiry: '', cardCvv: '' });
                  onClose(); 
                }} 
                className="btn-primary"
                style={{ maxWidth: '240px', margin: '0 auto', height: '48px' }}
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
