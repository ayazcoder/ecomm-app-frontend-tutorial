import React from 'react';
import { Route, Routes, useLocation, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Laptops from './pages/Laptops';
import Mobiles from './pages/Mobiles';
import Watches from './pages/Watches';
import Navbar from './components/Navbar';
import Layout from './components/Layout';
import Profile from './pages/Profile';
import Dashboard from './components/Dashboard';
import Products from './components/Products';
import Orders from './components/Orders';

// Fixed PrivateRoute (React Router v6)
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/auth" replace />;
};

const Router = () => {
  const location = useLocation();

  return (
    <>
      {/* Navbar visible on all pages except admin */}
      {
        !location.pathname.startsWith('/admin') && <Navbar />
      }

      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/laptops" element={<Laptops />} />
        <Route path="/mobiles" element={<Mobiles />} />
        <Route path="/watches" element={<Watches />} />

        {/* Admin Layout */}
        <Route path="/admin" element={<PrivateRoute> <Layout /> </PrivateRoute>}>

          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="profile" element={<Profile />} />

          {/* Not found inside admin */}
          <Route path="*" element={<div className='mt-5 font-bold text-2xl text-black py-20'>Not Found</div>} />

        </Route>

        {/* Global Not Found */}
        <Route path="*" element={<div className='mt-5 font-bold text-2xl text-black py-20'>Not Found</div>} />

      </Routes>
    </>
  );
};

export default Router;
