import React from 'react';
import { Link } from 'react-router-dom';
import { Home, LayoutDashboard, LogIn, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const auth = useAuth();

  // Step 4: Logout handler as function
  const handleLogout = () => {
    auth.logout();
  };

  return (
    <div className="navbar">
      <h2>Auth Demo</h2>
      <div className="nav-links">
        <Link to="/"><Home size={18} /> Home</Link>
        
        
        {auth.user ? (
          <>
            <Link to="/dashboard"><LayoutDashboard size={18} /> Dashboard</Link>
            <span>{auth.user}</span>
            <button onClick={handleLogout}><LogOut size={18} /> Logout</button>
          </>
        ) : (
          <Link to="/login"><LogIn size={18} /> Login</Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
