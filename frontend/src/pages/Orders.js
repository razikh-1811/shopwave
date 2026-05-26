import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../utils/api';
import './Orders.css';

const STATUS_COLORS = {
  Pending: 'pending', Processing: 'processing', Shipped: 'shipped',
  Delivered: 'delivered', Cancelled: 'cancelled',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders()
      .then((res) => setOrders(res.data.orders))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading"><div className="spinner" /></div>;

  return (
    <div className="page container">
      <h1 style={{ marginBottom: 28 }}>My Orders</h1>
      {orders.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: 64 }}>📦</div>
          <h3>No orders yet</h3>
          <p>Start shopping to see your orders here</p>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: 20 }}>Shop Now</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <Link to={`/orders/${order._id}`} key={order._id} className="order-card">
              <div className="order-header">
                <div>
                  <div className="order-id">#{order._id.slice(-8).toUpperCase()}</div>
                  <div className="order-date">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                </div>
                <span className={`badge badge-${STATUS_COLORS[order.orderStatus]}`}>{order.orderStatus}</span>
              </div>
              <div className="order-items">
                {order.orderItems.slice(0, 3).map((item) => (
                  <div key={item._id} className="order-item-preview">
                    <img src={item.image || 'https://via.placeholder.com/44'} alt="" />
                  </div>
                ))}
                {order.orderItems.length > 3 && (
                  <div className="order-item-more">+{order.orderItems.length - 3}</div>
                )}
                <span className="order-item-count">{order.orderItems.reduce((a, i) => a + i.quantity, 0)} item(s)</span>
              </div>
              <div className="order-footer">
                <div>
                  <span className="order-payment">{order.paymentMethod}</span>
                  {order.isPaid ? <span className="paid-badge">✓ Paid</span> : <span className="unpaid-badge">⏳ Pending Payment</span>}
                </div>
                <div className="order-total">₹{order.totalPrice.toFixed(2)}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
