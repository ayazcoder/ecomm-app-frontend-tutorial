import React, { useState } from 'react'
import AuthImg from '../assets/images/auth.png'
import Button from '../components/Button/Button'
import Login from './Login'
import Signup from './Signup'

const Auth = () => {
    const [isLogin, setIsLogin] = useState(false)
    return (
        <div className='w-full flex items-center justify-between h-screen'>
            <div className='w-8/12 h-full hidden md:flex  flex-col items-center justify-center overflow-hidden '>
                <img src={AuthImg} alt="not found" className='w-full h-full object-cover' />
            </div>
            <div className='w-full md:w-4/12 h-full flex items-center justify-center'>
                {/* signup and login */}
                {
                    isLogin ? <Login setIsLogin={setIsLogin}/> : <Signup setIsLogin={setIsLogin}/>
                }

            </div>
        </div>
    )
}

export default Auth
