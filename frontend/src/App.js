import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';

import AuthPage from './pages/AuthPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminRooms from './pages/AdminRooms';
import AdminAllocations from './pages/AdminAllocations';
import AdminStudents from './pages/AdminStudents';
import StudentDashboard from './pages/StudentDashboard';
import StudentRooms from './pages/StudentRooms';
import MyAllocation from './pages/MyAllocation';

import './index.css';

const HomeRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'} replace />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/login" element={<AuthPage />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={
            <PrivateRoute role="admin"><AdminDashboard /></PrivateRoute>
          } />
          <Route path="/admin/rooms" element={
            <PrivateRoute role="admin"><AdminRooms /></PrivateRoute>
          } />
          <Route path="/admin/allocations" element={
            <PrivateRoute role="admin"><AdminAllocations /></PrivateRoute>
          } />
          <Route path="/admin/students" element={
            <PrivateRoute role="admin"><AdminStudents /></PrivateRoute>
          } />

          {/* Student Routes */}
          <Route path="/student/dashboard" element={
            <PrivateRoute role="student"><StudentDashboard /></PrivateRoute>
          } />
          <Route path="/student/rooms" element={
            <PrivateRoute role="student"><StudentRooms /></PrivateRoute>
          } />
          <Route path="/student/my-allocation" element={
            <PrivateRoute role="student"><MyAllocation /></PrivateRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
