import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import API from '../utils/api';

const defaultForm = {
  roomNumber: '', type: 'single', capacity: 1, floor: 1,
  price: '', facilities: '', status: 'available', description: ''
};

const AdminRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editRoom, setEditRoom] = useState(null);
  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const fetchRooms = async () => {
    try {
      const { data } = await API.get('/rooms');
      setRooms(data.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRooms(); }, []);

  const openAdd = () => {
    setEditRoom(null);
    setForm(defaultForm);
    setMsg('');
    setShowModal(true);
  };

  const openEdit = (room) => {
    setEditRoom(room);
    setForm({
      ...room,
      facilities: (room.facilities || []).join(', ')
    });
    setMsg('');
    setShowModal(true);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      const payload = {
        ...form,
        capacity: Number(form.capacity),
        floor: Number(form.floor),
        price: Number(form.price),
        facilities: form.facilities ? form.facilities.split(',').map(f => f.trim()).filter(Boolean) : []
      };
      if (editRoom) {
        await API.put(`/rooms/${editRoom._id}`, payload);
      } else {
        await API.post('/rooms', payload);
      }
      setShowModal(false);
      fetchRooms();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error saving room');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this room?')) return;
    try {
      await API.delete(`/rooms/${id}`);
      fetchRooms();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting room');
    }
  };

  return (
    <Layout title="Manage Rooms" subtitle="Add, edit and delete hostel rooms">
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <button className="btn btn-primary" onClick={openAdd}>➕ Add Room</button>
      </div>

      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : rooms.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🏠</div>
          <h3>No rooms yet</h3>
          <p>Click "Add Room" to get started.</p>
        </div>
      ) : (
        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Room No.</th><th>Type</th><th>Floor</th><th>Capacity</th>
                  <th>Occupied</th><th>Price/Month</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map(room => (
                  <tr key={room._id}>
                    <td><strong>#{room.roomNumber}</strong></td>
                    <td style={{ textTransform: 'capitalize' }}>{room.type}</td>
                    <td>Floor {room.floor}</td>
                    <td>{room.capacity}</td>
                    <td>{room.occupiedCount}</td>
                    <td>₹{room.price?.toLocaleString()}</td>
                    <td><span className={`badge badge-${room.status}`}>{room.status}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-outline btn-sm" onClick={() => openEdit(room)}>✏️ Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(room._id)}>🗑️ Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editRoom ? '✏️ Edit Room' : '➕ Add New Room'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                {msg && <div className="alert alert-error">⚠️ {msg}</div>}
                <div className="form-row">
                  <div className="form-group">
                    <label>Room Number *</label>
                    <input name="roomNumber" className="form-control" value={form.roomNumber}
                      onChange={handleChange} placeholder="e.g. 101" required />
                  </div>
                  <div className="form-group">
                    <label>Type *</label>
                    <select name="type" className="form-control" value={form.type} onChange={handleChange}>
                      <option value="single">Single</option>
                      <option value="double">Double</option>
                      <option value="triple">Triple</option>
                      <option value="dormitory">Dormitory</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Capacity *</label>
                    <input name="capacity" type="number" min="1" className="form-control"
                      value={form.capacity} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Floor *</label>
                    <input name="floor" type="number" min="0" className="form-control"
                      value={form.floor} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Price / Month (₹) *</label>
                    <input name="price" type="number" min="0" className="form-control"
                      value={form.price} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Status</label>
                    <select name="status" className="form-control" value={form.status} onChange={handleChange}>
                      <option value="available">Available</option>
                      <option value="full">Full</option>
                      <option value="maintenance">Maintenance</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Facilities (comma separated)</label>
                  <input name="facilities" className="form-control" value={form.facilities}
                    onChange={handleChange} placeholder="WiFi, AC, Attached Bathroom" />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea name="description" className="form-control" rows={2}
                    value={form.description} onChange={handleChange} placeholder="Optional description..." />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? '⏳ Saving...' : (editRoom ? '💾 Update Room' : '➕ Add Room')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default AdminRooms;
