import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [allocation, setAllocation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/allocations/my')
      .then(({ data }) => {
        const active = data.data.find(a => ['pending', 'approved'].includes(a.status));
        setAllocation(active || data.data[0] || null);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const statusInfo = {
    pending: { color: '#d97706', bg: '#fffbeb', icon: '⏳', msg: 'Your application is under review by the admin.' },
    approved: { color: '#16a34a', bg: '#f0fdf4', icon: '🎉', msg: 'Congratulations! Your room has been allocated.' },
    rejected: { color: '#dc2626', bg: '#fef2f2', icon: '❌', msg: 'Your application was rejected. You may apply again.' },
    vacated: { color: '#64748b', bg: '#f1f5f9', icon: '🚪', msg: 'You have vacated your room.' },
  };

  return (
    <Layout title={`Welcome, ${user?.name?.split(' ')[0]}! 👋`} subtitle="Your hostel dashboard">
      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#eff6ff' }}>👤</div>
              <div className="stat-value" style={{ fontSize: 18 }}>{user?.name}</div>
              <div className="stat-label">Your Name</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#f0fdf4' }}>🎓</div>
              <div className="stat-value" style={{ fontSize: 18 }}>{user?.studentId || 'N/A'}</div>
              <div className="stat-label">Student ID</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#f5f3ff' }}>📚</div>
              <div className="stat-value" style={{ fontSize: 18 }}>{user?.course || 'N/A'}</div>
              <div className="stat-label">Course</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#fff7ed' }}>📞</div>
              <div className="stat-value" style={{ fontSize: 18 }}>{user?.phone || 'N/A'}</div>
              <div className="stat-label">Phone</div>
            </div>
          </div>

          <div className="card" style={{ marginBottom: 20 }}>
            <div className="card-header"><h3>🏠 Allocation Status</h3></div>
            <div className="card-body">
              {!allocation ? (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <p style={{ color: '#64748b', marginBottom: 16 }}>
                    You haven't applied for a room yet.
                  </p>
                  <a href="/student/rooms" className="btn btn-primary">🔍 Browse Available Rooms</a>
                </div>
              ) : (
                <div style={{
                  background: statusInfo[allocation.status]?.bg,
                  border: `1px solid ${statusInfo[allocation.status]?.color}30`,
                  borderRadius: 10,
                  padding: 20
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                    <span style={{ fontSize: 32 }}>{statusInfo[allocation.status]?.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 16, color: statusInfo[allocation.status]?.color }}>
                        Status: {allocation.status.toUpperCase()}
                      </div>
                      <div style={{ color: '#64748b', fontSize: 13 }}>
                        {statusInfo[allocation.status]?.msg}
                      </div>
                    </div>
                  </div>

                  {allocation.room && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12 }}>
                      {[
                        { label: 'Room Number', value: `#${allocation.room.roomNumber}` },
                        { label: 'Room Type', value: allocation.room.type },
                        { label: 'Floor', value: `Floor ${allocation.room.floor}` },
                        { label: 'Price/Month', value: `₹${allocation.room.price?.toLocaleString()}` },
                      ].map(item => (
                        <div key={item.label} style={{ background: '#fff', borderRadius: 8, padding: '10px 14px' }}>
                          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.5px' }}>{item.label}</div>
                          <div style={{ fontWeight: 600, marginTop: 2, textTransform: 'capitalize' }}>{item.value}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {allocation.remarks && (
                    <div style={{ marginTop: 12, padding: '10px 14px', background: '#fff', borderRadius: 8, fontSize: 13 }}>
                      <strong>Remarks:</strong> {allocation.remarks}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h3>⚡ Quick Links</h3></div>
            <div className="card-body" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a href="/student/rooms" className="btn btn-primary">🏠 Browse Rooms</a>
              <a href="/student/my-allocation" className="btn btn-outline">📋 My Application</a>
            </div>
          </div>
        </>
      )}
    </Layout>
  );
};

export default StudentDashboard;
