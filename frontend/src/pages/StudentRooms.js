import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import API from '../utils/api';

const StudentRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState('');
  const [msg, setMsg] = useState({ text: '', type: '' });
  const [filter, setFilter] = useState('available');

  useEffect(() => {
    API.get(`/rooms${filter ? `?status=${filter}` : ''}`)
      .then(({ data }) => setRooms(data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [filter]);

  const handleApply = async (roomId) => {
    if (!window.confirm('Apply for this room?')) return;
    setApplying(roomId);
    setMsg({ text: '', type: '' });
    try {
      await API.post('/allocations/apply', { roomId });
      setMsg({ text: '✅ Application submitted! Check your dashboard for status.', type: 'success' });
    } catch (err) {
      setMsg({ text: `⚠️ ${err.response?.data?.message || 'Error applying'}`, type: 'error' });
    } finally { setApplying(''); }
  };

  return (
    <Layout title="Available Rooms" subtitle="Browse and apply for hostel rooms">
      <div className="filters-bar">
        <select value={filter} onChange={e => { setFilter(e.target.value); setLoading(true); }}>
          <option value="">All Rooms</option>
          <option value="available">Available Only</option>
          <option value="full">Full</option>
          <option value="maintenance">Maintenance</option>
        </select>
        <span style={{ color: '#64748b', fontSize: 13, marginLeft: 'auto' }}>{rooms.length} room(s)</span>
      </div>

      {msg.text && (
        <div className={`alert alert-${msg.type === 'success' ? 'success' : 'error'}`} style={{ marginBottom: 16 }}>
          {msg.text}
        </div>
      )}

      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : rooms.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🏠</div>
          <h3>No rooms found</h3>
          <p>Check back later or try a different filter.</p>
        </div>
      ) : (
        <div className="rooms-grid">
          {rooms.map(room => (
            <div className="room-card" key={room._id}>
              <div className="room-card-header">
                <div>
                  <div className="room-number">Room #{room.roomNumber}</div>
                  <div className="room-type">{room.type} • Floor {room.floor}</div>
                </div>
                <span className={`badge badge-${room.status}`}>{room.status}</span>
              </div>

              <div className="room-details">
                <div className="room-detail-item">
                  <label>Capacity</label>
                  <p>{room.capacity} person(s)</p>
                </div>
                <div className="room-detail-item">
                  <label>Occupied</label>
                  <p>{room.occupiedCount} / {room.capacity}</p>
                </div>
                <div className="room-detail-item">
                  <label>Price</label>
                  <p>₹{room.price?.toLocaleString()}/mo</p>
                </div>
                <div className="room-detail-item">
                  <label>Availability</label>
                  <p>{room.capacity - room.occupiedCount} seat(s)</p>
                </div>
              </div>

              {room.facilities?.length > 0 && (
                <div className="room-facilities">
                  {room.facilities.map((f, i) => (
                    <span key={i} className="facility-tag">{f}</span>
                  ))}
                </div>
              )}

              {room.description && (
                <p style={{ fontSize: 12.5, color: '#64748b', marginBottom: 12 }}>{room.description}</p>
              )}

              <button
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
                disabled={room.status !== 'available' || applying === room._id}
                onClick={() => handleApply(room._id)}
              >
                {applying === room._id ? '⏳ Applying...' : room.status === 'available' ? '📩 Apply Now' : '🚫 Unavailable'}
              </button>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default StudentRooms;
