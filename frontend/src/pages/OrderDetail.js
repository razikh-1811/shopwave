import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrder, markAsPaid } from '../utils/api';
import { toast } from 'react-toastify';
import './OrderDetail.css';

const STATUS_STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrder(id).then((res) => setOrder(res.data.order)).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  const handlePay = async () => {
    try {
      const res = await markAsPaid(id, { id: `PAY_${Date.now()}`, status: 'COMPLETED', update_time: new Date().toISOString() });
      setOrder(res.data.order);
      toast.success('Payment confirmed!');
    } catch (err) {
      toast.error('Payment failed');
    }
  };

  if (loading) return <div className="loading"><div className="spinner" /></div>;
  if (!order) return <div className="empty-state"><h3>Order not found</h3></div>;

  const statusIndex = STATUS_STEPS.indexOf(order.orderStatus);

  return (
    <div className="page container">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
        <Link to="/orders" style={{ color: 'var(--text2)', fontSize: 14 }}>← My Orders</Link>
        <span style={{ color: 'var(--text3)' }}>/</span>
        <span style={{ fontFamily: 'monospace', fontSize: 14 }}>#{order._id.slice(-8).toUpperCase()}</span>
      </div>

      <div className="order-detail-layout">
        <div>
          {/* Tracking */}
          {order.orderStatus !== 'Cancelled' && (
            <div className="card" style={{ marginBottom: 20 }}>
              <h3 style={{ marginBottom: 20 }}>Order Tracking</h3>
              <div className="tracking-steps">
                {STATUS_STEPS.map((step, i) => (
                  <div key={step} className={`tracking-step ${i <= statusIndex ? 'done' : ''} ${i === statusIndex ? 'current' : ''}`}>
                    <div className="step-dot">{i < statusIndex ? '✓' : i + 1}</div>
                    <span>{step}</span>
                    {i < STATUS_STEPS.length - 1 && <div className={`step-line ${i < statusIndex ? 'done' : ''}`} />}
                  </div>
                ))}
              </div>
              {order.trackingNumber && (
                <div style={{ marginTop: 16, fontSize: 14, color: 'var(--text2)' }}>
                  Tracking #: <strong style={{ fontFamily: 'monospace', color: 'var(--accent)' }}>{order.trackingNumber}</strong>
                </div>
              )}
            </div>
          )}

          {/* Items */}
          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 16 }}>Order Items</h3>
            {order.orderItems.map((item) => (
              <div key={item._id} className="od-item">
                <img src={item.image || 'https://via.placeholder.com/56'} alt="" />
                <div className="od-item-info">
                  <span className="od-item-name">{item.name}</span>
                  <span className="od-item-qty">Qty: {item.quantity} × ₹{item.price.toLocaleString()}</span>
                </div>
                <span className="od-item-total">₹{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>

          {/* Shipping */}
          <div className="card">
            <h3 style={{ marginBottom: 14 }}>Shipping Address</h3>
            <div style={{ color: 'var(--text2)', fontSize: 14, lineHeight: 1.8 }}>
              <strong style={{ color: 'var(--text)' }}>{order.shippingAddress.fullName}</strong><br />
              {order.shippingAddress.address}<br />
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}<br />
              {order.shippingAddress.country}<br />
              📞 {order.shippingAddress.phone}
            </div>
          </div>
        </div>

        {/* Summary */}
        <aside>
          <div className="card" style={{ marginBottom: 16 }}>
            <h3 style={{ marginBottom: 16 }}>Payment Summary</h3>
            <div className="summary-line"><span>Subtotal</span><span>₹{order.itemsPrice.toLocaleString()}</span></div>
            <div className="summary-line"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'Free' : `₹${order.shippingPrice}`}</span></div>
            <div className="summary-line"><span>Tax</span><span>₹{order.taxPrice.toLocaleString()}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 18, marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
              <span>Total</span><span>₹{order.totalPrice.toFixed(2)}</span>
            </div>
            <div style={{ marginTop: 16, padding: '10px', borderRadius: 8, background: order.isPaid ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)', color: order.isPaid ? 'var(--green)' : 'var(--gold)', fontSize: 14, fontWeight: 600, textAlign: 'center' }}>
              {order.isPaid ? `✓ Paid on ${new Date(order.paidAt).toLocaleDateString()}` : '⏳ Payment Pending'}
            </div>
            {!order.isPaid && order.paymentMethod !== 'COD' && (
              <button className="btn btn-primary" onClick={handlePay} style={{ width: '100%', justifyContent: 'center', marginTop: 12 }}>
                Pay Now
              </button>
            )}
          </div>
          <div className="card">
            <div style={{ fontSize: 13, color: 'var(--text2)' }}>
              <div><strong style={{ color: 'var(--text)' }}>Payment Method</strong><br />{order.paymentMethod}</div>
              <div style={{ marginTop: 12 }}><strong style={{ color: 'var(--text)' }}>Order Status</strong><br />
                <span className={`badge badge-${order.orderStatus.toLowerCase()}`}>{order.orderStatus}</span>
              </div>
              <div style={{ marginTop: 12 }}><strong style={{ color: 'var(--text)' }}>Order Placed</strong><br />{new Date(order.createdAt).toLocaleString()}</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
