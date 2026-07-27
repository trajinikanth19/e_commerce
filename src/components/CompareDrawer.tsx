import React, { useState } from 'react';
import { X, Scale, ShoppingCart, Trash2, Check } from 'lucide-react';
import { useShop, type Product } from '../context/ShopContext';

export const CompareDrawer: React.FC = () => {
  const { compareList, toggleCompare, clearCompare, addToCart } = useShop();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addedItemMap, setAddedItemMap] = useState<Record<string, boolean>>({});

  if (compareList.length === 0) return null;

  const handleQuickAdd = (product: Product) => {
    const defaultColor = product.colors[0] || 'Default';
    addToCart(product, 1, defaultColor);
    
    // Show check icon feedback
    setAddedItemMap(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItemMap(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  return (
    <>
      {/* Floating Bottom Compare Bar */}
      <div className="compare-floating-bar animate-fade-in">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Scale size={18} style={{ color: 'var(--primary-color)' }} />
          <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-color)' }}>
            COMPARE ({compareList.length}/3)
          </span>
        </div>

        <div className="compare-floating-thumbnails">
          {compareList.map((product) => (
            <div key={product.id} className="compare-thumbnail-item">
              <img src={product.image} alt={product.name} />
              <button 
                className="compare-thumbnail-remove"
                onClick={() => toggleCompare(product)}
                aria-label={`Remove ${product.name} from comparison`}
              >
                <X size={10} />
              </button>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn-primary" 
            style={{ padding: '8px 16px', fontSize: '12px', height: '36px', borderRadius: 'var(--radius-sm)' }}
            onClick={() => setIsModalOpen(true)}
          >
            Compare Now
          </button>
          <button 
            className="btn-secondary" 
            style={{ padding: '8px 12px', fontSize: '12px', height: '36px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
            onClick={clearCompare}
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Fullscreen Overlay Comparison Dashboard */}
      {isModalOpen && (
        <div className="compare-overlay animate-fade-in" onClick={() => setIsModalOpen(false)}>
          <div className="compare-modal-wrapper animate-scale-up" onClick={(e) => e.stopPropagation()}>
            {/* Close button */}
            <button 
              className="modal-close-btn" 
              onClick={() => setIsModalOpen(false)}
              aria-label="Close comparison"
              style={{ top: '24px', right: '24px' }}
            >
              <X size={20} />
            </button>

            <h3 style={{ fontSize: '22px', fontWeight: 800, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Scale size={24} style={{ color: 'var(--accent-color)' }} /> PRODUCT COMPARISON
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Comparing details, specifications, and options side-by-side.
            </p>

            <div className="compare-table-wrapper">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    {compareList.map((product) => (
                      <td key={product.id} className="compare-header-cell">
                        <img src={product.image} alt={product.name} />
                        <h4>{product.name}</h4>
                        <span className="product-category" style={{ display: 'inline-block', marginBottom: '8px' }}>{product.category}</span>
                      </td>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th>Price</th>
                    {compareList.map((product) => (
                      <td key={product.id} style={{ fontWeight: 800, fontSize: '16px', color: 'var(--accent-color)', textAlign: 'center' }}>
                        ${product.price.toFixed(2)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th>Rating</th>
                    {compareList.map((product) => (
                      <td key={product.id} style={{ textAlign: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', color: 'var(--accent-color)', fontWeight: 600 }}>
                          ★ {product.rating}
                          <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>({product.reviewsCount} reviews)</span>
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th>Colors</th>
                    {compareList.map((product) => (
                      <td key={product.id} style={{ textAlign: 'center' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
                          {product.colors.map((color) => (
                            <span 
                              key={color} 
                              style={{ 
                                fontSize: '11px', 
                                background: 'var(--bg-surface-elevated)', 
                                border: '1px solid var(--border-color)', 
                                padding: '4px 8px', 
                                borderRadius: '4px',
                                fontWeight: 600
                              }}
                            >
                              {color}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th>Specifications</th>
                    {compareList.map((product) => (
                      <td key={product.id} style={{ verticalAlign: 'top' }}>
                        <ul style={{ listStyleType: 'none', paddingLeft: 0, fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {product.specs.map((spec, idx) => (
                            <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                              <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>•</span>
                              {spec}
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th>Description</th>
                    {compareList.map((product) => (
                      <td key={product.id} style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5, verticalAlign: 'top' }}>
                        {product.description}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th>Action</th>
                    {compareList.map((product) => (
                      <td key={product.id} style={{ textAlign: 'center' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                          <button
                            onClick={() => handleQuickAdd(product)}
                            className="btn-primary"
                            style={{ 
                              padding: '8px 16px', 
                              fontSize: '12px', 
                              width: '140px',
                              height: '38px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '6px'
                            }}
                          >
                            {addedItemMap[product.id] ? (
                              <>
                                <Check size={14} /> Added
                              </>
                            ) : (
                              <>
                                <ShoppingCart size={14} /> Add to Cart
                              </>
                            )}
                          </button>
                          <button
                            onClick={() => toggleCompare(product)}
                            style={{ 
                              background: 'none', 
                              border: 'none', 
                              color: 'red', 
                              fontSize: '12px', 
                              fontWeight: 600,
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            <Trash2 size={12} /> Remove
                          </button>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
