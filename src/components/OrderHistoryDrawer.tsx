import React from 'react';
import { X, Package, Calendar, MapPin, CheckCircle, ArrowRight } from 'lucide-react';
import { useShop, type Order } from '../context/ShopContext';

interface OrderHistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderHistoryDrawer: React.FC<OrderHistoryDrawerProps> = ({ isOpen, onClose }) => {
  const { orders, updateOrderStatus } = useShop();

  const steps: Order['status'][] = ['Processing', 'Shipped', 'In Transit', 'Delivered'];

  const handleSimulateNext = (orderId: string, currentStatus: Order['status']) => {
    const currentIndex = steps.indexOf(currentStatus);
    if (currentIndex < steps.length - 1) {
      const nextStatus = steps[currentIndex + 1];
      updateOrderStatus(orderId, nextStatus);
    }
  };

  const getProgressWidth = (status: Order['status']) => {
    const index = steps.indexOf(status);
    return `${(index / (steps.length - 1)) * 100}%`;
  };

  return (
    <div className={`drawer-backdrop ${isOpen ? 'active' : ''}`} onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px' }}>
        {/* Header */}
        <div className="drawer-header">
          <h3 className="drawer-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Package size={20} /> MY ORDERS
          </h3>
          <button className="drawer-close-btn" onClick={onClose} aria-label="Close orders">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="drawer-content" style={{ padding: '24px' }}>
          {orders.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', gap: '16px' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--bg-surface-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                <Package size={28} />
              </div>
              <div>
                <h4 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>No orders found</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>You haven't placed any orders yet. Put some premium audio gear in your cart and check out!</p>
              </div>
              <button 
                onClick={onClose}
                className="btn-secondary"
                style={{ marginTop: '12px', width: 'auto', padding: '10px 24px' }}
              >
                Back to Store
              </button>
            </div>
          ) : (
            <div className="order-history-list">
              {orders.map((order) => {
                const activeIndex = steps.indexOf(order.status);
                return (
                  <div key={order.id} className="order-card">
                    {/* Header */}
                    <div className="order-card-header">
                      <div>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>ORDER REFERENCE</span>
                        <h4 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-color)' }}>{order.id}</h4>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end' }}>
                          <Calendar size={11} /> {order.date}
                        </span>
                        <span style={{ fontSize: '15px', fontWeight: 800, color: 'var(--accent-color)' }}>
                          ${order.total.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Shipping Address */}
                    <div style={{ fontSize: '13px', background: 'var(--bg-surface)', padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                      <p style={{ fontWeight: 700, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={12} /> Ship To: {order.shippingAddress.name}
                      </p>
                      <p style={{ color: 'var(--text-muted)' }}>{order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.zip}</p>
                    </div>

                    {/* Items List */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {order.items.map((item, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px' }}>
                          <img src={item.product.image} alt={item.product.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                          <div style={{ flexGrow: 1 }}>
                            <span style={{ fontWeight: 600 }}>{item.product.name}</span>
                            <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '11px' }}>Color: {item.selectedColor} | Qty: {item.quantity}</span>
                          </div>
                          <span style={{ fontWeight: 700 }}>${(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    {/* Timeline Progress Bar */}
                    <div style={{ marginTop: '12px' }}>
                      <div className="order-timeline">
                        <div className="order-timeline-progress" style={{ width: getProgressWidth(order.status) }}></div>
                        {steps.map((step, idx) => {
                          const isCompleted = idx < activeIndex;
                          const isActive = idx === activeIndex;
                          return (
                            <div 
                              key={step} 
                              className={`order-timeline-step ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}
                            >
                              <div className="order-timeline-dot">
                                {isCompleted ? '✓' : idx + 1}
                              </div>
                              <span className="order-timeline-label">{step}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Action simulation */}
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
                      {order.status !== 'Delivered' ? (
                        <button 
                          className="simulate-btn"
                          onClick={() => handleSimulateNext(order.id, order.status)}
                          style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                        >
                          Simulate Delivery Step <ArrowRight size={12} />
                        </button>
                      ) : (
                        <span style={{ color: 'green', fontSize: '13px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <CheckCircle size={14} /> Delivered & Signed
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
