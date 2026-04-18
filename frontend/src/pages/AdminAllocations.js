import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import API from '../utils/api';

const AdminAllocations = () => {
  const [allocations, setAllocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [updating, setUpdating] = useState('');

  const fetchAllocations = async () => {
    try {
      const url = filter ? `/allocations?status=${filter}` : '/allocations';
      const { data } = await API.get(url);
      setAllocations(data.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchAllocations(); }, [filter]);

  const handleUpdate = async (id, status) => {
    const remarks = status === 'rejected' ? window.prompt('Reason for rejection (optional):') : '';
    setUpdating(id + status);
    try {
      await API.put(`/allocations/${id}`, { status, remarks });
      fetchAllocations();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating');
    } finally { setUpdating(''); }
  };

  return (
    <Layout title="Room Allocations" subtitle="Manage student room applications">
      <div className="filters-bar">
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">All Applications</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="vacated">Vacated</option>
        </select>
        <span style={{ marginLeft: 'auto', color: '#64748b', fontSize: 13 }}>
          {allocations.length} record(s)
        </span>
      </div>

      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : allocations.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No applications found</h3>
          <p>Student applications will appear here.</p>
        </div>
      ) : (
        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student</th><th>Email</th><th>Room</th><th>Type</th>
                  <th>Applied</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {allocations.map(alloc => (
                  <tr key={alloc._id}>
                    <td><strong>{alloc.student?.name}</strong><br /><span style={{ fontSize: 11, color: '#64748b' }}>{alloc.student?.studentId}</span></td>
                    <td>{alloc.student?.email}</td>
                    <td><strong>#{alloc.room?.roomNumber}</strong></td>
                    <td style={{ textTransform: 'capitalize' }}>{alloc.room?.type}</td>
                    <td>{new Date(alloc.applicationDate).toLocaleDateString('en-IN')}</td>
                    <td><span className={`badge badge-${alloc.status}`}>{alloc.status}</span></td>
                    <td>
                      {alloc.status === 'pending' && (
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button className="btn btn-success btn-sm"
                            disabled={updating === alloc._id + 'approved'}
                            onClick={() => handleUpdate(alloc._id, 'approved')}>
                            ✅ Approve
                          </button>
                          <button className="btn btn-danger btn-sm"
                            disabled={updating === alloc._id + 'rejected'}
                            onClick={() => handleUpdate(alloc._id, 'rejected')}>
                            ❌ Reject
                          </button>
                        </div>
                      )}
                      {alloc.status === 'approved' && (
                        <button className="btn btn-outline btn-sm"
                          onClick={() => handleUpdate(alloc._id, 'vacated')}>
                          🚪 Vacate
                        </button>
                      )}
                      {['rejected', 'vacated'].includes(alloc.status) && (
                        <span style={{ color: '#94a3b8', fontSize: 12 }}>No action</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default AdminAllocations;
