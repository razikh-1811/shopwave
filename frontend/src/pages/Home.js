import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getFeaturedProducts } from '../utils/api';
import ProductCard from '../components/ProductCard';
import './Home.css';

const CATEGORIES = [
  { name: 'Electronics', icon: '💻', color: '#7c6af7' },
  { name: 'Clothing', icon: '👗', color: '#ec4899' },
  { name: 'Books', icon: '📚', color: '#f59e0b' },
  { name: 'Home & Garden', icon: '🏡', color: '#10b981' },
  { name: 'Sports', icon: '⚽', color: '#3b82f6' },
  { name: 'Toys', icon: '🧸', color: '#f97316' },
  { name: 'Beauty', icon: '💄', color: '#a855f7' },
  { name: 'Automotive', icon: '🚗', color: '#64748b' },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFeaturedProducts()
      .then((res) => setFeatured(res.data.products))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-content">
          <div className="hero-badge">✦ New Arrivals 2024</div>
          <h1 className="hero-title">
            Discover Your<br />
            <span className="gradient-text">Perfect Style</span>
          </h1>
          <p className="hero-subtitle">
            Explore thousands of products across all categories. Quality guaranteed, delivered to your door.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '16px' }}>
              Shop Now →
            </Link>
            <Link to="/products?category=Electronics" className="btn btn-outline" style={{ padding: '14px 28px', fontSize: '16px' }}>
              Electronics
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat"><strong>10K+</strong><span>Products</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>50K+</strong><span>Customers</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>4.9★</strong><span>Rating</span></div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section container">
        <div className="section-header">
          <h2>Shop by Category</h2>
          <Link to="/products" className="see-all">View All →</Link>
        </div>
        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${cat.name}`}
              className="category-card"
              style={{ '--cat-color': cat.color }}
            >
              <span className="cat-icon">{cat.icon}</span>
              <span className="cat-name">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section container">
        <div className="section-header">
          <h2>Featured Products</h2>
          <Link to="/products?featured=true" className="see-all">View All →</Link>
        </div>
        {loading ? (
          <div className="loading"><div className="spinner" /></div>
        ) : (
          <div className="grid grid-4">
            {featured.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </section>

      {/* Promo Banner */}
      <section className="promo-banner container">
        <div className="promo-content">
          <div className="promo-tag">Limited Time Offer</div>
          <h2>Free Shipping on Orders Over ₹999</h2>
          <p>Plus 18% GST included in all prices. No hidden charges.</p>
          <Link to="/products" className="btn btn-primary">Shop Now</Link>
        </div>
        <div className="promo-decoration">🛍️</div>
      </section>
    </div>
  );
}
