import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from '../utils/api';
import { toast } from 'react-toastify';
import './Profile.css';

export default function Profile() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    address: {
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      zipCode: user?.address?.zipCode || '',
      country: user?.address?.country || '',
    },
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(form);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page container">
      <div className="profile-layout">
        <div className="profile-sidebar">
          <div className="profile-avatar">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <h2>{user?.name}</h2>
          <p className="profile-email">{user?.email}</p>
          <span className={`badge ${user?.role === 'admin' ? 'badge-processing' : 'badge-shipped'}`}>
            {user?.role}
          </span>
          <div className="profile-joined">
            Member since {new Date(user?.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
          </div>
        </div>

        <div className="profile-main">
          <div className="card">
            <h3 style={{ marginBottom: 24 }}>Edit Profile</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-section">
                <h4>Personal Information</h4>
                <div className="form-group">
                  <label>Full Name</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Email (cannot be changed)</label>
                  <input value={user?.email} disabled style={{ opacity: 0.5 }} />
                </div>
              </div>

              <div className="form-section">
                <h4>Default Shipping Address</h4>
                <div className="form-grid-2">
                  <div className="form-group full">
                    <label>Street Address</label>
                    <input
                      value={form.address.street}
                      onChange={(e) => setForm({ ...form, address: { ...form.address, street: e.target.value } })}
                      placeholder="123 Main St, Building A"
                    />
                  </div>
                  <div className="form-group">
                    <label>City</label>
                    <input
                      value={form.address.city}
                      onChange={(e) => setForm({ ...form, address: { ...form.address, city: e.target.value } })}
                    />
                  </div>
                  <div className="form-group">
                    <label>State</label>
                    <input
                      value={form.address.state}
                      onChange={(e) => setForm({ ...form, address: { ...form.address, state: e.target.value } })}
                    />
                  </div>
                  <div className="form-group">
                    <label>ZIP / Postal Code</label>
                    <input
                      value={form.address.zipCode}
                      onChange={(e) => setForm({ ...form, address: { ...form.address, zipCode: e.target.value } })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Country</label>
                    <input
                      value={form.address.country}
                      onChange={(e) => setForm({ ...form, address: { ...form.address, country: e.target.value } })}
                    />
                  </div>
                </div>
              </div>

              <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
