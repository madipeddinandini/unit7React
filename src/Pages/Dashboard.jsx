import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useLocation } from 'react-router-dom';

const Dashboard = () => {
  const auth = useAuth();
  const location = useLocation();

  console.log(location); 

  const handleLogout = () => {
    auth.logout();
  };

  return (
    <div className="page">
      <h1>Welcome, {auth.user}</h1>
      <p>This is a protected Dashboard page</p>
      <button onClick={handleLogout}>Sign Out</button>
    </div>
  );
};

export default Dashboard;