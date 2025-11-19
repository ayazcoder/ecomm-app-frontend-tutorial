import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Products from '../components/Products'

const Landing = () => {
    return (
        <div>
            {/* Navbar */}
            <div className='h-screen'>
                <Navbar />
                <Hero />
                <Products   />
            </div>
        </div>
    )
}

export default Landing

