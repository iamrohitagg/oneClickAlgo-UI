import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import StartGrid from './components/StartGrid';
import StartShortGrid from './components/StartShortGrid';
import ActiveGrid from './components/ActiveGrid';
import Navbar from './components/Navbar';
// import './styles/theme.css';  // Import the new theme CSS
import './App.css';

const PrivateRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

const PrivateLayout = ({ onLogout, navigateToLogin }) => {
  return (
    <div className="app-container">
      <Navbar onLogout={onLogout} navigateToLogin={navigateToLogin} />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

const App = () => {
  const { isAuthenticated, logout: authLogout, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const success = await authLogout();
    if (success) {
      navigate('/login');
    }
  };

  const navigateToLogin = () => {
    navigate("/login");
  };

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app">
      <Routes>
        <Route element={<PrivateRoute />}>
          <Route
            element={
              <PrivateLayout
                onLogout={handleLogout}
                navigateToLogin={navigateToLogin}
              />
            }
          >
            <Route path="start-grid" element={<StartGrid />} />
            <Route path="start-short-grid" element={<StartShortGrid />} />
            <Route path="active-bot" element={<ActiveGrid />} />
          </Route>
        </Route>
        <Route path="/login" element={<Login />} />
        <Route
          element={
            <PrivateLayout
              onLogout={handleLogout}
              navigateToLogin={navigateToLogin}
            />
          }
        >
          <Route index path="dashboard" element={<Dashboard />} />
          {/* Redirect any unknown route to the dashboard */}
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Route>
      </Routes>
    </div>
  );
};

const AppWrapper = () => (
  <Router>
    <App />
  </Router>
);

export default AppWrapper;
