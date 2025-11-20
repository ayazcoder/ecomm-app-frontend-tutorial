import React from 'react'
import Sidebar from './Sidebar'
import { Outlet, useLocation } from "react-router-dom";

const Layout = () => {
    const location = useLocation()
    const {pathname} = location
    // /admin/products
    const pathSegments = pathname.split('/')
    // ["", "admin", "products"]
    const pathSegment = pathSegments[2]

    console.log(location)
    return (
        <div className='w-full h-screen'>
            <div className='w-2/12 bg-white h-full float-left'>
                <Sidebar />
            </div>
            <div className='w-10/12 bg-gray-400 h-full float-left overflow-scroll '>
            <div className="w-full h-[60px] bg-gray-800 text-white p-4 fixed top-0 z-10 capitalize">{pathSegment}</div>
                <Outlet/>
            </div>
        </div>
    )
}

export default Layout
