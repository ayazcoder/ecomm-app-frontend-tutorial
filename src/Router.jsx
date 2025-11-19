import React, { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Laptops from './pages/Laptops'
import Mobiles from './pages/Mobiles'
import Watches from './pages/Watches'
import Navbar from './components/Navbar'

const Router = () => {
    const location = useLocation()
    return (
        <>
            {
                location.pathname === '/' ? null :
            <Navbar />
            }
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/laptops" element={<Laptops />} />
                <Route path="/mobiles" element={<Mobiles />} />
                <Route path="/watches" element={<Watches />} />
            </Routes>
        </>
    )
}

export default Router
