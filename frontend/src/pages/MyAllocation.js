import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import API from '../utils/api';

const MyAllocation = () => {
  const [allocations, setAllocations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/allocations/my')
      .then(({ data }) => setAllocations(data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const statusConfig = {
    pending:  { icon: '⏳', color: '#d97706', bg: '#fffbeb', label: 'Under Review' },
    approved: { icon: '✅', color: '#16a34a', bg: '#f0fdf4', label: 'Approved' },
    rejected: { icon: '❌', color: '#dc2626', bg: '#fef2f2', label: 'Rejected' },
    vacated:  { icon: '🚪', color: '#475569', bg: '#f1f5f9', label: 'Vacated' },
  };

  return (
    <Layout title="My Applications" subtitle="Track your room application history">
      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : allocations.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No applications yet</h3>
          <p>Go to <a href="/student/rooms" style={{ color: '#2563eb' }}>Available Rooms</a> to apply.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {allocations.map(alloc => {
            const cfg = statusConfig[alloc.status] || statusConfig.pending;
            return (
              <div className="card" key={alloc._id} style={{ borderLeft: `4px solid ${cfg.color}` }}>
                <div className="card-body">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontSize: 36 }}>{cfg.icon}</span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 17 }}>
                          Room #{alloc.room?.roomNumber}
                          <span style={{ fontSize: 13, fontWeight: 400, color: '#64748b', textTransform: 'capitalize', marginLeft: 6 }}>
                            ({alloc.room?.type})
                          </span>
                        </div>
                        <div style={{ color: '#64748b', fontSize: 13, marginTop: 2 }}>
                          Floor {alloc.room?.floor} • ₹{alloc.room?.price?.toLocaleString()}/month
                        </div>
                      </div>
                    </div>
                    <div style={{
                      background: cfg.bg, color: cfg.color,
                      padding: '6px 14px', borderRadius: 20,
                      fontWeight: 700, fontSize: 13
                    }}>
                      {cfg.label}
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 10, marginTop: 16 }}>
                    <div style={{ background: '#f8fafc', borderRadius: 8, padding: '10px 14px' }}>
                      <div style={{ fontSize: 10.5, fontWeight: 600, textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.5px' }}>Applied On</div>
                      <div style={{ fontWeight: 600, marginTop: 2 }}>
                        {new Date(alloc.applicationDate).toLocaleDateString('en-IN')}
                      </div>
                    </div>
                    {alloc.allocationDate && (
                      <div style={{ background: '#f0fdf4', borderRadius: 8, padding: '10px 14px' }}>
                        <div style={{ fontSize: 10.5, fontWeight: 600, textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.5px' }}>Allocated On</div>
                        <div style={{ fontWeight: 600, marginTop: 2, color: '#16a34a' }}>
                          {new Date(alloc.allocationDate).toLocaleDateString('en-IN')}
                        </div>
                      </div>
                    )}
                    {alloc.vacateDate && (
                      <div style={{ background: '#f1f5f9', borderRadius: 8, padding: '10px 14px' }}>
                        <div style={{ fontSize: 10.5, fontWeight: 600, textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.5px' }}>Vacated On</div>
                        <div style={{ fontWeight: 600, marginTop: 2 }}>
                          {new Date(alloc.vacateDate).toLocaleDateString('en-IN')}
                        </div>
                      </div>
                    )}
                    {alloc.room?.facilities?.length > 0 && (
                      <div style={{ background: '#f8fafc', borderRadius: 8, padding: '10px 14px' }}>
                        <div style={{ fontSize: 10.5, fontWeight: 600, textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.5px' }}>Facilities</div>
                        <div style={{ fontWeight: 500, marginTop: 2, fontSize: 12.5 }}>
                          {alloc.room.facilities.join(', ')}
                        </div>
                      </div>
                    )}
                  </div>

                  {alloc.remarks && (
                    <div style={{ marginTop: 12, padding: '10px 14px', background: '#fff7ed', borderRadius: 8, fontSize: 13, color: '#92400e' }}>
                      <strong>Admin Remarks:</strong> {alloc.remarks}
                    </div>
                  )}

                  {alloc.status === 'rejected' && (
                    <div style={{ marginTop: 12 }}>
                      <a href="/student/rooms" className="btn btn-primary btn-sm">
                        🔍 Browse Other Rooms
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Layout>
  );
};

export default MyAllocation;
