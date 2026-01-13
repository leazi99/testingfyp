import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import { LayoutDashboard, Users, ShieldAlert } from 'lucide-react';
import Card from '../../components/Card';
import './Admin.css';

const ADMIN_LINKS = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard },
  { label: 'Users', to: '/admin/users', icon: Users },
  { label: 'Reports', to: '/admin/reports', icon: ShieldAlert },
];

const AdminDashboard = () => {
  return (
    <Routes>
      <Route element={<DashboardLayout sidebarTitle="Admin Panel" sidebarLinks={ADMIN_LINKS} />}>
        <Route index element={<AdminOverview />} />
        <Route path="users" element={<div className="p-4">User Management (Coming Soon)</div>} />
      </Route>
    </Routes>
  );
};

const AdminOverview = () => (
  <div className="admin-overview">
    <h1 className="page-title">Admin Dashboard</h1>

    <div className="stats-grid">
      <StatCard label="Total Users" value="1,240" />
      <StatCard label="Active Jobs" value="45" />
      <StatCard label="Revenue" value="$12,500" />
    </div>

    <Card className="admin-chart-placeholder">
      <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Revenue Chart Placeholder</p>
    </Card>
  </div>
);

const StatCard = ({ label, value }) => (
  <Card className="stat-card">
    <p className="stat-label">{label}</p>
    <p className="stat-value">{value}</p>
  </Card>
);

export default AdminDashboard;
