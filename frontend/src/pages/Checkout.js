import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { createOrder } from '../utils/api';
import { toast } from 'react-toastify';
import './Checkout.css';

const PAYMENT_METHODS = ['Credit Card', 'Debit Card', 'PayPal', 'COD'];

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [form, setForm] = useState({
    fullName: '', address: '', city: '', state: '', postalCode: '', country: 'India', phone: ''
  });

  const shipping = cartTotal > 999 ? 0 : 99;
  const tax = Math.round(cartTotal * 0.18 * 100) / 100;
  const total = cartTotal + shipping + tax;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const orderData = {
        orderItems: cartItems.map((i) => ({ product: i._id, quantity: i.quantity })),
        shippingAddress: form,
        paymentMethod,
      };
      const res = await createOrder(orderData);
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/orders/${res.data.order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page container">
      <h1 style={{ marginBottom: 32 }}>Checkout</h1>
      <form onSubmit={handleSubmit} className="checkout-layout">
        <div className="checkout-main">
          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 20 }}>Shipping Address</h3>
            <div className="form-grid">
              <div className="form-group full">
                <label>Full Name *</label>
                <input name="fullName" value={form.fullName} onChange={handleChange} required />
              </div>
              <div className="form-group full">
                <label>Address *</label>
                <input name="address" value={form.address} onChange={handleChange} required placeholder="Street, Building, Area" />
              </div>
              <div className="form-group">
                <label>City *</label>
                <input name="city" value={form.city} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>State *</label>
                <input name="state" value={form.state} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Postal Code *</label>
                <input name="postalCode" value={form.postalCode} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Phone *</label>
                <input name="phone" value={form.phone} onChange={handleChange} required type="tel" />
              </div>
              <div className="form-group">
                <label>Country *</label>
                <input name="country" value={form.country} onChange={handleChange} required />
              </div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: 20 }}>Payment Method</h3>
            <div className="payment-options">
              {PAYMENT_METHODS.map((m) => (
                <label key={m} className={`payment-option ${paymentMethod === m ? 'selected' : ''}`}>
                  <input type="radio" name="payment" value={m} checked={paymentMethod === m} onChange={() => setPaymentMethod(m)} />
                  <span>{m === 'COD' ? '💵 Cash on Delivery' : m === 'Credit Card' ? '💳 Credit Card' : m === 'Debit Card' ? '🏦 Debit Card' : '🅿️ PayPal'}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <aside className="checkout-summary">
          <div className="card">
            <h3 style={{ marginBottom: 16 }}>Order Summary</h3>
            {cartItems.map((item) => (
              <div key={item._id} className="checkout-item">
                <img src={item.images?.[0] || 'https://via.placeholder.com/48'} alt="" />
                <div className="checkout-item-info">
                  <span className="checkout-item-name">{item.name}</span>
                  <span className="checkout-item-qty">× {item.quantity}</span>
                </div>
                <span>₹{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid var(--border)', marginTop: 16, paddingTop: 16 }}>
              <div className="summary-line"><span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
              <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span></div>
              <div className="summary-line"><span>Tax (18%)</span><span>₹{tax.toLocaleString()}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 18, marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                <span>Total</span><span>₹{total.toFixed(2)}</span>
              </div>
            </div>
            <button
              className="btn btn-primary"
              type="submit"
              disabled={loading || cartItems.length === 0}
              style={{ width: '100%', justifyContent: 'center', padding: 14, fontSize: 16, marginTop: 20 }}
            >
              {loading ? 'Placing Order...' : `Place Order · ₹${total.toFixed(2)}`}
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
}
