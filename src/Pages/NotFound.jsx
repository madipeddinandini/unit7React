import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="page">
      <h1>404 - Page Not Found</h1>
      <p>The page you’re looking for doesn’t exist.</p>
      <p>Enter an invalid route intentionally to see this page.</p>
      <Link to="/">Go Home</Link>
    </div>
  );
};

export default NotFound;