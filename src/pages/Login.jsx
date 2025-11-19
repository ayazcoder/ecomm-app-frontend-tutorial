import { useState } from 'react'
import Button from '../components/Button/Button'
import InputField from '../components/InputFields/InputField'

const Login = ({ setIsLogin }) => {

    const [email, setEmail] = useState(null)
    const [password, setPassword] = useState(null)
    const handleClick = (value) => {
        alert(`${value} Clicked`)
    }
    return (
        <div className="flex flex-col items-start justify-center  gap-6 w-[80%] md:w-[60%]">
            <h3 className='font-bold text-2xl shadow-2xl'>Log in to Exclusive</h3>
            <p className="text-xs font-semibold">
                Enter your details below
            </p>
            <InputField type={"email"} placeholder={"Enter your email"} handleChange={(e) => setEmail(e.targe.value)} />
            <InputField type={"password"} placeholder={"Enter your password"} handleChange={(e) => setPassword(e.targe.value)} />

            <div className="flex items-center pt-4 w-full justify-between">
                <Button
                    label={"Login"}
                    type={"button"}
                    onClick={() => handleClick("Login Button")}
                    bgcolor={'bg-[#DB4444]'}
                    color={'text-white'}
                />
                <p className='text-[#DB4444] text-base cursor-pointer' onClick={() => handleClick("Forgot Button")}>Forgot Password?</p>
            </div>
            <p className='text-[#DB4444] text-center text-xs cursor-pointer w-full' onClick={() => setIsLogin(false)}>Don't have an account? Signup.</p>
        </div>
    )
}

export default Login
