import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RequireAuth = ({ children }) => {
  const auth = useAuth();
  const location = useLocation();

  console.log({ path: location.pathname }); 

  // If logged in → show page. If not → redirect to login + save path
  if (auth.user) {
    return children;
  }

  return <Navigate to="/login" state={{ path: location.pathname }} replace />;
};

export default RequireAuth;