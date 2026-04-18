import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'student',
    studentId: '', phone: '', course: ''
  });

  const { login, register, loading } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    let result;
    if (isLogin) {
      result = await login(formData.email, formData.password);
    } else {
      if (!formData.name || !formData.email || !formData.password) {
        setError('Please fill all required fields');
        return;
      }
      result = await register(formData);
    }

    if (result.success) {
      navigate(result.role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="logo-icon">🏨</div>
          <h1>Hostel Management</h1>
          <p>{isLogin ? 'Welcome back! Sign in to continue.' : 'Create your account to get started.'}</p>
        </div>

        {error && <div className="alert alert-error">⚠️ {error}</div>}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <div className="form-group">
                <label>Full Name *</label>
                <input name="name" className="form-control" placeholder="John Doe"
                  value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Student ID</label>
                  <input name="studentId" className="form-control" placeholder="STU001"
                    value={formData.studentId} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input name="phone" className="form-control" placeholder="9876543210"
                    value={formData.phone} onChange={handleChange} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Course</label>
                  <input name="course" className="form-control" placeholder="B.Tech CSE"
                    value={formData.course} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <select name="role" className="form-control" value={formData.role} onChange={handleChange}>
                    <option value="student">Student</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
            </>
          )}

          <div className="form-group">
            <label>Email Address *</label>
            <input name="email" type="email" className="form-control" placeholder="you@example.com"
              value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Password *</label>
            <input name="password" type="password" className="form-control" placeholder="Min. 6 characters"
              value={formData.password} onChange={handleChange} required />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '10px', justifyContent: 'center' }} disabled={loading}>
            {loading ? '⏳ Please wait...' : (isLogin ? '🔐 Login' : '✅ Register')}
          </button>
        </form>

        <div className="auth-toggle">
          {isLogin ? (
            <>Don't have an account? <a onClick={() => { setIsLogin(false); setError(''); }}>Register here</a></>
          ) : (
            <>Already have an account? <a onClick={() => { setIsLogin(true); setError(''); }}>Login here</a></>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
