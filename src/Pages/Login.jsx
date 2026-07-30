import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const Login = () => {
  const [name, setName] = useState('');
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  console.log("location from login", location);

  const redirectPath = location.state?.path || '/';
  console.log("redirectPath", redirectPath);

  const handleLogin = () => {
    if (name.trim() === "") {
      alert("Name cannot be empty"); 
      return;
    }
    auth.login(name); // store in context
    navigate(redirectPath, { replace: true }); 
  };

  useEffect(() => {
    console.log(auth.user);
  }, [auth.user]);

  return (
    <div className="page">
      <h1>Welcome! Please Login</h1>
      <input 
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;