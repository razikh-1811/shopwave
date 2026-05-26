import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Cart.css';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const shipping = cartTotal > 999 ? 0 : 99;
  const tax = Math.round(cartTotal * 0.18 * 100) / 100;
  const total = cartTotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="page container">
        <div className="empty-state">
          <div style={{ fontSize: 80 }}>🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add some products to get started</p>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: 20 }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page container">
      <div className="cart-layout">
        <div className="cart-main">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h1>Shopping Cart ({cartItems.length} items)</h1>
            <button className="btn btn-outline" onClick={clearCart} style={{ fontSize: 13 }}>Clear Cart</button>
          </div>

          {cartItems.map((item) => (
            <div key={item._id} className="cart-item">
              <img
                src={item.images?.[0] || 'https://via.placeholder.com/80'}
                alt={item.name}
                className="cart-item-img"
              />
              <div className="cart-item-info">
                <Link to={`/products/${item._id}`} className="cart-item-name">{item.name}</Link>
                <div className="cart-item-category">{item.category}</div>
                <div className="price">₹{item.price.toLocaleString()}</div>
              </div>
              <div className="cart-item-qty">
                <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item._id, Math.min(item.stock, item.quantity + 1))}>+</button>
              </div>
              <div className="cart-item-total">₹{(item.price * item.quantity).toLocaleString()}</div>
              <button className="cart-remove" onClick={() => removeFromCart(item._id)}>✕</button>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-line"><span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
          <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span></div>
          <div className="summary-line"><span>GST (18%)</span><span>₹{tax.toLocaleString()}</span></div>
          {shipping === 0 && <div className="free-shipping-note">🎉 You qualify for free shipping!</div>}
          <div className="summary-total"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
          <button
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '16px' }}
            onClick={() => { if (!user) navigate('/login?redirect=/checkout'); else navigate('/checkout'); }}
          >
            {user ? 'Proceed to Checkout →' : 'Login to Checkout →'}
          </button>
          <Link to="/products" className="continue-shopping">← Continue Shopping</Link>
        </aside>
      </div>
    </div>
  );
}
