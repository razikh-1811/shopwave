import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <div className="loading"><div className="spinner" /></div>;
  if (!user) return <Navigate to={`/login?redirect=${location.pathname}`} replace />;
  return children;
}

export function AdminRoute({ children }) {
  const { user, isAdmin, loading } = useAuth();
  const location = useLocation();
  if (loading) return <div className="loading"><div className="spinner" /></div>;
  if (!user) return <Navigate to={`/login?redirect=${location.pathname}`} replace />;
  if (!isAdmin) return <Navigate to="/" replace />;
  return children;
}
