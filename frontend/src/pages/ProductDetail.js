import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProduct, addReview } from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);

  useEffect(() => {
    getProduct(id)
      .then((res) => setProduct(res.data.product))
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    toast.success(`${product.name} added to cart!`);
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to review'); return; }
    setReviewLoading(true);
    try {
      await addReview(id, { rating, comment });
      toast.success('Review submitted!');
      setComment('');
      const res = await getProduct(id);
      setProduct(res.data.product);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error submitting review');
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading) return <div className="loading"><div className="spinner" /></div>;
  if (!product) return null;

  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="page container">
      <div className="product-detail">
        {/* Images */}
        <div className="pd-images">
          <img
            src={product.images?.[activeImg] || 'https://via.placeholder.com/500x400'}
            alt={product.name}
            className="pd-main-image"
          />
          {product.images?.length > 1 && (
            <div className="pd-thumbnails">
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt=""
                  className={`pd-thumb ${i === activeImg ? 'active' : ''}`}
                  onClick={() => setActiveImg(i)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="pd-info">
          <div className="pd-category">{product.category} · {product.brand}</div>
          <h1 className="pd-name">{product.name}</h1>
          <div className="pd-rating">
            <span className="stars">{'★'.repeat(Math.round(product.ratings || 0))}{'☆'.repeat(5 - Math.round(product.ratings || 0))}</span>
            <span>{product.ratings?.toFixed(1)} ({product.numReviews} reviews)</span>
          </div>
          <div className="pd-price">
            <span className="price" style={{ fontSize: 28 }}>₹{product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="price-original" style={{ fontSize: 16 }}>₹{product.originalPrice.toLocaleString()}</span>
                <span className="price-discount" style={{ fontSize: 14 }}>Save {discount}%</span>
              </>
            )}
          </div>
          <div className={`pd-stock ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
            {product.stock > 0 ? `✓ In Stock (${product.stock} available)` : '✗ Out of Stock'}
          </div>
          <p className="pd-description">{product.description}</p>

          {product.stock > 0 && (
            <div className="pd-actions">
              <div className="qty-control">
                <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))}>+</button>
              </div>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={handleAddToCart}>
                🛒 Add to Cart
              </button>
            </div>
          )}

          <div className="pd-meta">
            <div><span>Shipping</span><span>{product.price > 999 ? 'Free' : '₹99'}</span></div>
            <div><span>Tax</span><span>18% GST included</span></div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="reviews-section">
        <h2>Customer Reviews</h2>
        {product.reviews?.length === 0 ? (
          <p className="no-reviews">No reviews yet. Be the first!</p>
        ) : (
          <div className="reviews-list">
            {product.reviews?.map((r) => (
              <div key={r._id} className="review-card">
                <div className="review-header">
                  <div className="review-avatar">{r.name?.[0]?.toUpperCase()}</div>
                  <div>
                    <strong>{r.name}</strong>
                    <div className="stars">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
                  </div>
                  <span className="review-date">{new Date(r.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="review-comment">{r.comment}</p>
              </div>
            ))}
          </div>
        )}

        {user && (
          <form className="review-form" onSubmit={handleReview}>
            <h3>Write a Review</h3>
            <div className="rating-select">
              {[1,2,3,4,5].map((r) => (
                <span
                  key={r}
                  className={`star-btn ${r <= rating ? 'active' : ''}`}
                  onClick={() => setRating(r)}
                >★</span>
              ))}
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience..."
              rows={4}
              required
            />
            <button className="btn btn-primary" type="submit" disabled={reviewLoading}>
              {reviewLoading ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
