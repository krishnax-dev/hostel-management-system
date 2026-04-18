import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import API from '../utils/api';

const AdminStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchStudents = async () => {
    try {
      const { data } = await API.get('/admin/students');
      setStudents(data.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this student?')) return;
    try {
      await API.delete(`/admin/students/${id}`);
      fetchStudents();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting student');
    }
  };

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase()) ||
    (s.studentId || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout title="Students" subtitle="All registered students">
      <div className="filters-bar">
        <input
          type="text"
          placeholder="🔍 Search by name, email or ID..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ minWidth: 260 }}
        />
        <span style={{ marginLeft: 'auto', color: '#64748b', fontSize: 13 }}>
          {filtered.length} student(s)
        </span>
      </div>

      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h3>No students found</h3>
          <p>{search ? 'Try a different search term.' : 'Students will appear here after registering.'}</p>
        </div>
      ) : (
        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th><th>Student ID</th><th>Email</th>
                  <th>Course</th><th>Phone</th><th>Joined</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s._id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: '50%', background: '#2563eb',
                          color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontWeight: 700, fontSize: 13, flexShrink: 0
                        }}>
                          {s.name.charAt(0).toUpperCase()}
                        </div>
                        <strong>{s.name}</strong>
                      </div>
                    </td>
                    <td>{s.studentId || '—'}</td>
                    <td>{s.email}</td>
                    <td>{s.course || '—'}</td>
                    <td>{s.phone || '—'}</td>
                    <td>{new Date(s.createdAt).toLocaleDateString('en-IN')}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s._id)}>
                        🗑️ Remove
                      </button>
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

export default AdminStudents;
