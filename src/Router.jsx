import React, { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Laptops from './pages/Laptops'
import Mobiles from './pages/Mobiles'
import Watches from './pages/Watches'
import Navbar from './components/Navbar'
import Layout from './components/Layout'
import Profile from './pages/Profile'
import Dashboard from './components/Dashboard'
import Products from './components/Products'
import Orders from './components/Orders'

const Router = () => {
    const location = useLocation()
    return (
        <>
            {
                location.pathname === '/' || location.pathname !== '/admin' || location.pathname !== '/admin/' ? null :
                    <Navbar />
            }
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/laptops" element={<Laptops />} />
                <Route path="/mobiles" element={<Mobiles />} />
                <Route path="/watches" element={<Watches />} />
                <Route path="/admin" element={
                    <Layout />
                }>
                    <Route path="/admin/dashboard" element={<Dashboard />} />
                    <Route path="/admin/products" element={<Products />} />
                    <Route path="/admin/orders" element={<Orders />} />
                    <Route path="/admin/profile" element={<Profile />} />
                    <Route path="*" element={<div className='mt-5 font-bold text-2xl text-black py-20'>Not Found</div>} />
                </Route>

            </Routes>
        </>
    )
}

export default Router
