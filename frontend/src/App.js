import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import RapportPage from './pages/RapportPage';
import PointagePage from './pages/PointagePage';
import CongesPage from './pages/CongesPage';
import Layout from './components/Layout';

function PrivateRoute({ children, adminOnly }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && user.role !== 'ROLE_ADMIN') return <Navigate to="/pointage" />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
            <Route index element={<Navigate to="/pointage" />} />
            <Route path="pointage" element={<PointagePage />} />
            <Route path="conges" element={<CongesPage />} />
            <Route path="dashboard" element={
              <PrivateRoute adminOnly><Dashboard /></PrivateRoute>
            } />
            <Route path="rapport" element={
              <PrivateRoute adminOnly><RapportPage /></PrivateRoute>
            } />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
