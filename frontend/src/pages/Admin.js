import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getOrderStats, adminGetAllProducts, getAllOrders, updateOrderStatus, deleteProduct, createProduct, updateProduct, getAllUsers } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import './Admin.css';

const EMPTY_PRODUCT = { name: '', description: '', price: '', originalPrice: '', category: 'Electronics', brand: '', stock: '', featured: false, images: [''] };
const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Beauty', 'Automotive', 'Other'];
const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function Admin() {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [productModal, setProductModal] = useState(null); // null = closed, {} = new, product = edit
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT);

  useEffect(() => { if (!isAdmin) navigate('/'); }, [isAdmin, navigate]);

  useEffect(() => {
    if (tab === 'dashboard') {
      setLoading(true);
      getOrderStats().then((r) => setStats(r.data.stats)).finally(() => setLoading(false));
    } else if (tab === 'products') {
      setLoading(true);
      adminGetAllProducts().then((r) => setProducts(r.data.products)).finally(() => setLoading(false));
    } else if (tab === 'orders') {
      setLoading(true);
      getAllOrders({ limit: 50 }).then((r) => setOrders(r.data.orders)).finally(() => setLoading(false));
    } else if (tab === 'users') {
      setLoading(true);
      getAllUsers().then((r) => setUsers(r.data.users)).finally(() => setLoading(false));
    }
  }, [tab]);

  const openAddProduct = () => { setProductForm(EMPTY_PRODUCT); setProductModal('new'); };
  const openEditProduct = (p) => { setProductForm({ ...p, images: p.images?.length ? p.images : [''] }); setProductModal('edit'); };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      const data = { ...productForm, price: Number(productForm.price), originalPrice: Number(productForm.originalPrice), stock: Number(productForm.stock) };
      if (productModal === 'new') await createProduct(data);
      else await updateProduct(productForm._id, data);
      toast.success(`Product ${productModal === 'new' ? 'created' : 'updated'}!`);
      setProductModal(null);
      adminGetAllProducts().then((r) => setProducts(r.data.products));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving product');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      toast.success('Product deleted');
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch { toast.error('Error deleting product'); }
  };

  const handleStatusUpdate = async (orderId, status) => {
    try {
      await updateOrderStatus(orderId, { orderStatus: status });
      toast.success('Order status updated');
      setOrders((prev) => prev.map((o) => o._id === orderId ? { ...o, orderStatus: status } : o));
    } catch { toast.error('Error updating status'); }
  };

  return (
    <div className="page container">
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <div className="admin-tabs">
          {['dashboard', 'products', 'orders', 'users'].map((t) => (
            <button key={t} className={`admin-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Dashboard */}
      {tab === 'dashboard' && (
        loading ? <div className="loading"><div className="spinner" /></div> : stats && (
          <div>
            <div className="stats-grid">
              <div className="stat-card"><div className="stat-icon">📦</div><div><div className="stat-value">{stats.totalOrders}</div><div className="stat-label">Total Orders</div></div></div>
              <div className="stat-card"><div className="stat-icon">💰</div><div><div className="stat-value">₹{stats.totalRevenue?.toLocaleString() || 0}</div><div className="stat-label">Revenue</div></div></div>
              <div className="stat-card"><div className="stat-icon">📊</div><div><div className="stat-value">{stats.statusCounts?.find(s => s._id === 'Pending')?.count || 0}</div><div className="stat-label">Pending Orders</div></div></div>
              <div className="stat-card"><div className="stat-icon">✅</div><div><div className="stat-value">{stats.statusCounts?.find(s => s._id === 'Delivered')?.count || 0}</div><div className="stat-label">Delivered</div></div></div>
            </div>
            <h3 style={{ margin: '28px 0 16px' }}>Recent Orders</h3>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {stats.recentOrders?.map((o) => (
                    <tr key={o._id}>
                      <td><Link to={`/orders/${o._id}`} style={{ color: 'var(--accent)', fontFamily: 'monospace' }}>#{o._id.slice(-8).toUpperCase()}</Link></td>
                      <td>{o.user?.name}</td>
                      <td>₹{o.totalPrice?.toFixed(2)}</td>
                      <td><span className={`badge badge-${o.orderStatus?.toLowerCase()}`}>{o.orderStatus}</span></td>
                      <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {/* Products */}
      {tab === 'products' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
            <h2>{products.length} Products</h2>
            <button className="btn btn-primary" onClick={openAddProduct}>+ Add Product</button>
          </div>
          {loading ? <div className="loading"><div className="spinner" /></div> : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p._id}>
                      <td><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <img src={p.images?.[0]} alt="" style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 6 }} />
                        <span style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</span>
                      </div></td>
                      <td>{p.category}</td>
                      <td>₹{p.price?.toLocaleString()}</td>
                      <td><span style={{ color: p.stock > 0 ? 'var(--green)' : 'var(--red)', fontWeight: 600 }}>{p.stock}</span></td>
                      <td><span className={`badge ${p.isActive ? 'badge-delivered' : 'badge-cancelled'}`}>{p.isActive ? 'Active' : 'Inactive'}</span></td>
                      <td>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button className="btn btn-outline" style={{ padding: '5px 12px', fontSize: 12 }} onClick={() => openEditProduct(p)}>Edit</button>
                          <button className="btn btn-danger" style={{ padding: '5px 12px', fontSize: 12 }} onClick={() => handleDeleteProduct(p._id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Orders */}
      {tab === 'orders' && (
        <div>
          <h2 style={{ marginBottom: 20 }}>{orders.length} Orders</h2>
          {loading ? <div className="loading"><div className="spinner" /></div> : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Payment</th><th>Status</th><th>Update</th></tr></thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o._id}>
                      <td><Link to={`/orders/${o._id}`} style={{ color: 'var(--accent)', fontFamily: 'monospace', fontSize: 13 }}>#{o._id.slice(-8).toUpperCase()}</Link></td>
                      <td><div style={{ fontSize: 13 }}><div style={{ fontWeight: 600 }}>{o.user?.name}</div><div style={{ color: 'var(--text3)', fontSize: 12 }}>{o.user?.email}</div></div></td>
                      <td>₹{o.totalPrice?.toFixed(2)}</td>
                      <td><span style={{ fontSize: 12 }}>{o.paymentMethod}<br />{o.isPaid ? <span style={{ color: 'var(--green)', fontSize: 11 }}>✓ Paid</span> : <span style={{ color: 'var(--gold)', fontSize: 11 }}>⏳ Pending</span>}</span></td>
                      <td><span className={`badge badge-${o.orderStatus?.toLowerCase()}`}>{o.orderStatus}</span></td>
                      <td>
                        <select value={o.orderStatus} onChange={(e) => handleStatusUpdate(o._id, e.target.value)} style={{ width: 'auto', padding: '5px 8px', fontSize: 12 }}>
                          {ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Users */}
      {tab === 'users' && (
        <div>
          <h2 style={{ marginBottom: 20 }}>{users.length} Users</h2>
          {loading ? <div className="loading"><div className="spinner" /></div> : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,var(--accent),var(--accent2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, color: 'white', flexShrink: 0 }}>{u.name?.[0]?.toUpperCase()}</div>
                        {u.name}
                      </div></td>
                      <td>{u.email}</td>
                      <td><span className={`badge ${u.role === 'admin' ? 'badge-processing' : 'badge-shipped'}`}>{u.role}</span></td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Product Modal */}
      {productModal && (
        <div className="modal-overlay" onClick={() => setProductModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{productModal === 'new' ? 'Add New Product' : 'Edit Product'}</h3>
              <button onClick={() => setProductModal(null)} className="modal-close">✕</button>
            </div>
            <form onSubmit={handleSaveProduct} className="product-form">
              <div className="form-grid-2">
                <div className="form-group full"><label>Product Name *</label><input value={productForm.name} onChange={(e) => setProductForm({...productForm, name: e.target.value})} required /></div>
                <div className="form-group full"><label>Description *</label><textarea value={productForm.description} onChange={(e) => setProductForm({...productForm, description: e.target.value})} rows={3} required /></div>
                <div className="form-group"><label>Price (₹) *</label><input type="number" value={productForm.price} onChange={(e) => setProductForm({...productForm, price: e.target.value})} required min="0" /></div>
                <div className="form-group"><label>Original Price (₹)</label><input type="number" value={productForm.originalPrice} onChange={(e) => setProductForm({...productForm, originalPrice: e.target.value})} min="0" /></div>
                <div className="form-group"><label>Category *</label><select value={productForm.category} onChange={(e) => setProductForm({...productForm, category: e.target.value})}>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></div>
                <div className="form-group"><label>Brand</label><input value={productForm.brand} onChange={(e) => setProductForm({...productForm, brand: e.target.value})} /></div>
                <div className="form-group"><label>Stock *</label><input type="number" value={productForm.stock} onChange={(e) => setProductForm({...productForm, stock: e.target.value})} required min="0" /></div>
                <div className="form-group"><label>Image URL</label><input value={productForm.images?.[0] || ''} onChange={(e) => setProductForm({...productForm, images: [e.target.value]})} placeholder="https://..." /></div>
                <div className="form-group" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <input type="checkbox" id="featured" checked={productForm.featured} onChange={(e) => setProductForm({...productForm, featured: e.target.checked})} style={{ width: 'auto' }} />
                  <label htmlFor="featured" style={{ cursor: 'pointer' }}>Featured Product</label>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 8, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-outline" onClick={() => setProductModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
