import React from 'react'
import logo from '../assets/images/logo.png'
import { useNavigate } from 'react-router-dom'

const Sidebar = () => {
    const navigate = useNavigate()
    return (
        <div className='w-full px-5'>
            <div className="logo h-[50px] w-[80px] my-3">
                <img src={logo} alt="not found" className='' />
            </div>
            <div className="mt-14 flex flex-col justify-between h-full">
                <ul className='flex flex-col gap-1'>
                    <li className='bg-gray-600 p-2 rounded-xl text-white cursor-pointer' onClick={()=>navigate('/admin/dashboard')}>Dashboard</li >
                    <li className='bg-gray-600 p-2 rounded-xl text-white cursor-pointer' onClick={()=>navigate('/admin/products')}>Products</li >
                    <li className='bg-gray-600 p-2 rounded-xl text-white cursor-pointer' onClick={()=>navigate('/admin/orders')}>Orders</li >
                </ul>
                <div className="mt-24">
                    <li className='bg-red-300 p-2 rounded-xl text-white cursor-pointer'  onClick={()=>navigate('/auth')}>Logout</li >
                </div>
            </div>
        </div>
    )
}

export default Sidebar
