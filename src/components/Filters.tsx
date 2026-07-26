import React from 'react';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Filters: React.FC = () => {
  const {
    categoryFilter,
    setCategoryFilter,
    priceRange,
    setPriceRange,
    sortOption,
    setSortOption,
    resetFilters,
    filteredProducts,
    products
  } = useShop();

  const categories = ['All', 'Electronics', 'Fashion', 'Accessories', 'Home'];

  // Price brackets helper
  const activePriceBracket = () => {
    if (priceRange[0] === 0 && priceRange[1] === 1000) return 'all';
    if (priceRange[0] === 0 && priceRange[1] === 200) return 'under-200';
    if (priceRange[0] === 200 && priceRange[1] === 400) return '200-400';
    if (priceRange[0] === 400 && priceRange[1] === 1000) return 'over-400';
    return 'custom';
  };

  const handlePriceBracket = (bracket: string) => {
    if (bracket === 'all') setPriceRange([0, 1000]);
    else if (bracket === 'under-200') setPriceRange([0, 200]);
    else if (bracket === '200-400') setPriceRange([200, 400]);
    else if (bracket === 'over-400') setPriceRange([400, 1000]);
  };

  const isFiltered = categoryFilter !== 'All' || priceRange[0] !== 0 || priceRange[1] !== 1000 || sortOption !== 'featured';

  return (
    <div style={{ margin: '48px 0 24px' }}>
      <div 
        className="glass-panel" 
        style={{ 
          padding: '24px', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '20px',
          border: '1px solid var(--border-color)' 
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          {/* Category Tabs */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                style={{
                  padding: '10px 20px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '13px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  background: categoryFilter === cat ? 'var(--primary-color)' : 'transparent',
                  color: categoryFilter === cat ? 'var(--text-inverse)' : 'var(--text-muted)',
                  border: categoryFilter === cat ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
                  transition: 'all 0.2s'
                }}
                className="filter-tab-btn"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Right section: Sort and status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            {/* Sort Dropdown */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>SORT:</span>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                style={{
                  padding: '10px 16px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '13px',
                  fontWeight: 600,
                  background: 'var(--bg-surface-elevated)',
                  color: 'var(--text-color)',
                  border: '1px solid var(--border-color)',
                  cursor: 'pointer'
                }}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bottom filter row: Price filters */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <SlidersHorizontal size={14} /> PRICE:
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              {[
                { label: 'All Prices', id: 'all' },
                { label: 'Under $200', id: 'under-200' },
                { label: '$200 - $400', id: '200-400' },
                { label: 'Over $400', id: 'over-400' }
              ].map((bracket) => (
                <button
                  key={bracket.id}
                  onClick={() => handlePriceBracket(bracket.id)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '12px',
                    fontWeight: 600,
                    background: activePriceBracket() === bracket.id ? 'var(--accent-light)' : 'transparent',
                    color: activePriceBracket() === bracket.id ? 'var(--accent-color)' : 'var(--text-color)',
                    border: activePriceBracket() === bracket.id ? '1px solid var(--accent-color)' : '1px solid transparent',
                    transition: 'all 0.2s'
                  }}
                >
                  {bracket.label}
                </button>
              ))}
            </div>
          </div>

          {/* Filters Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 500 }}>
              Showing {filteredProducts.length} of {products.length} products
            </span>
            {isFiltered && (
              <button
                onClick={resetFilters}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'var(--accent-color)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                <RotateCcw size={12} /> Reset
              </button>
            )}
          </div>
        </div>
      </div>
      
      <style>{`
        .filter-tab-btn:hover {
          border-color: var(--text-color) !important;
          color: var(--text-color) !important;
        }
      `}</style>
    </div>
  );
};
