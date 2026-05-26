import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <Link to={`/products/${product._id}`} className="product-card">
      <div className="product-image">
        <img
          src={product.images?.[0] || 'https://via.placeholder.com/300x200?text=No+Image'}
          alt={product.name}
          loading="lazy"
        />
        {discount > 0 && <span className="discount-badge">-{discount}%</span>}
        {product.stock === 0 && <div className="out-of-stock-overlay">Out of Stock</div>}
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-rating">
          <span className="stars">{'★'.repeat(Math.round(product.ratings || 0))}{'☆'.repeat(5 - Math.round(product.ratings || 0))}</span>
          <span className="review-count">({product.numReviews || 0})</span>
        </div>
        <div className="product-footer">
          <div>
            <div className="price">₹{product.price.toLocaleString()}</div>
            {product.originalPrice > product.price && (
              <div className="price-original">₹{product.originalPrice.toLocaleString()}</div>
            )}
          </div>
          <button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? '✗' : '+'}
          </button>
        </div>
      </div>
    </Link>
  );
}
