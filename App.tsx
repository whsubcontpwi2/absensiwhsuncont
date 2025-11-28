import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<'admin' | 'viewer' | null>(null);

  useEffect(() => {
    // Check local storage for persistent login
    const savedRole = localStorage.getItem('subcont_user_role');
    if (savedRole === 'admin' || savedRole === 'viewer') {
      setUserRole(savedRole);
    }
  }, []);

  const handleLogin = (role: 'admin' | 'viewer') => {
    setUserRole(role);
    localStorage.setItem('subcont_user_role', role);
  };

  const handleLogout = () => {
    setUserRole(null);
    localStorage.removeItem('subcont_user_role');
  };

  return (
    <>
      {userRole ? (
        <Dashboard onLogout={handleLogout} userRole={userRole} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </>
  );
};

export default App;