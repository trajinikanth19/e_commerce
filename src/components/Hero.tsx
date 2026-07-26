import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Product } from '../context/ShopContext';

interface HeroProps {
  flagshipProduct: Product;
  onExplore: () => void;
  onViewProduct: (product: Product) => void;
}

export const Hero: React.FC<HeroProps> = ({ flagshipProduct, onExplore, onViewProduct }) => {
  return (
    <section className="hero-section">
      <div className="hero-bg">
        <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&auto=format&fit=crop&q=80" alt="Curated Premium Collection storefront" />
      </div>
      <div className="hero-overlay"></div>
      
      <div className="container" style={{ position: 'relative', width: '100%', zIndex: 10 }}>
        <div className="hero-content animate-fade-in">
          <p className="hero-subtitle">Curated Premium Collection</p>
          <h1 className="hero-title">
            Refined Essentials for <br />
            <span style={{ color: 'var(--accent-color)' }}>Modern Living</span>
          </h1>
          <p className="hero-description">
            Explore our handpicked selection of top-tier electronics, designer apparel, premium lifestyle accessories, and modern home essentials.
          </p>
          
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button 
              onClick={() => onViewProduct(flagshipProduct)} 
              className="hero-cta"
            >
              Shop Featured <ArrowRight size={18} />
            </button>
            <button 
              onClick={onExplore}
              className="btn-secondary"
              style={{ padding: '16px 36px', width: 'auto', borderRadius: 'var(--radius-md)', backdropFilter: 'blur(10px)', background: 'rgba(255,255,255,0.05)' }}
            >
              Explore Collection
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
