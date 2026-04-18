import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import API from '../utils/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/stats')
      .then(({ data }) => setStats(data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const statCards = stats ? [
    { label: 'Total Rooms', value: stats.totalRooms, icon: '🏠', color: '#eff6ff', iconBg: '#2563eb' },
    { label: 'Available Rooms', value: stats.availableRooms, icon: '✅', color: '#f0fdf4', iconBg: '#16a34a' },
    { label: 'Full Rooms', value: stats.fullRooms, icon: '🔴', color: '#fef2f2', iconBg: '#dc2626' },
    { label: 'Maintenance', value: stats.maintenanceRooms, icon: '🔧', color: '#fffbeb', iconBg: '#d97706' },
    { label: 'Total Students', value: stats.totalStudents, icon: '👥', color: '#f5f3ff', iconBg: '#7c3aed' },
    { label: 'Pending Requests', value: stats.pendingApplications, icon: '⏳', color: '#fff7ed', iconBg: '#ea580c' },
    { label: 'Active Allocations', value: stats.approvedAllocations, icon: '🎯', color: '#ecfeff', iconBg: '#0891b2' },
  ] : [];

  return (
    <Layout title="Admin Dashboard" subtitle="Overview of your hostel management system">
      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : (
        <>
          <div className="stats-grid">
            {statCards.map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="stat-icon" style={{ background: s.color }}>
                  {s.icon}
                </div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-header">
              <h3>📌 Quick Actions</h3>
            </div>
            <div className="card-body" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a href="/admin/rooms" className="btn btn-primary">➕ Add New Room</a>
              <a href="/admin/allocations" className="btn btn-success">📋 Review Applications</a>
              <a href="/admin/students" className="btn btn-outline">👥 View Students</a>
            </div>
          </div>
        </>
      )}
    </Layout>
  );
};

export default AdminDashboard;
