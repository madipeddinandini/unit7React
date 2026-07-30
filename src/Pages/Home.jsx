import React from 'react';
import { Navigate } from 'react-router-dom';
// import { useLocation } from 'react-router-dom';

const Home = () => {
  // const location = useLocation();
  // console.log(location);
  
  return <Navigate to="/login" />; // default entry → login
};

export default Home;