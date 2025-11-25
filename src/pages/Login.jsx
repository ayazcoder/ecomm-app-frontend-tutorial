import { useState } from 'react'
import Button from '../components/Button/Button'
import InputField from '../components/InputFields/InputField'
import { auth } from '../api/apiService'
import { useNavigate } from 'react-router-dom'

const Login = ({ setIsLogin }) => {
const navigate = useNavigate()
    const [email, setEmail] = useState()
    const [password, setPassword] = useState()
    const [errors, setErrors] = useState({})

    const validate = () => {
        const newErrors = {}
        if (!email) newErrors.email = 'Email is required'
        else if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = 'Enter a valid email'

        if (!password) newErrors.password = 'Password is required'
        // else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters'

        setErrors(newErrors)
        
        return Object.keys(newErrors).length === 0
    
    }
    const handleClick = async (value) => {
        // validate before proceeding
        if (!validate()) return
        // proceed with login logic
        // alert(`${value} Clicked`)  
        try {
            const res = await auth.login(email, password)
            console.log('res', res)
            const {token, message} = res
            alert(message)

            localStorage.setItem('token', token)
            navigate('/admin/dashboard')
        } catch (error) {
            console.log('err', error)
        } 
    }

    return (
        <div className="flex flex-col items-start justify-center  gap-6 w-[80%] md:w-[60%]">
            <h3 className='font-bold text-2xl shadow-2xl'>Log in to Exclusive</h3>
            <p className="text-xs font-semibold">
                Enter your details below
            </p>

            <div className="w-full">
                <InputField type={"email"} placeholder={"Enter your email"} handleChange={(e) => { setEmail(e.target.value); setErrors(prev => ({ ...prev, email: null })) }} />
                {errors.email && <p className='text-red-500 text-xs mt-1'>{errors.email}</p>}
            </div>

            <div className="w-full">
                <InputField type={"password"} placeholder={"Enter your password"} handleChange={(e) => { setPassword(e.target.value); setErrors(prev => ({ ...prev, password: null })) }} />
                {errors.password && <p className='text-red-500 text-xs mt-1'>{errors.password}</p>}
            </div>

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
