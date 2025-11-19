import { useState } from 'react'
import Button from '../components/Button/Button'
import InputField from '../components/InputFields/InputField'

const Signup = ({ setIsLogin }) => {
  const [email, setEmail] = useState(null)
  const [password, setPassword] = useState(null)
  const [contact, setContact] = useState(null)
  const [userName, setUserName] = useState(null)
  const [confirmPassword, setConfirmPassword] = useState(null)

  const handleClick = (value) => {
    alert(`${value} Clicked`)
  }

  return (
    <div className="flex flex-col items-start justify-center  gap-4 w-[80%] md:w-[60%]">
      <h3 className='font-bold text-2xl shadow-2xl'>Signup in to Exclusive</h3>
      <p className="text-xs font-semibold">
        Enter your details below
      </p>

      <InputField type={"text"} placeholder={"Enter your Name"} handleChange={(e) => setUserName(e.target.value)} />
      <InputField type={"email"} placeholder={"Enter your Email"} handleChange={(e) => setEmail(e.target.value)} />
      <InputField type={"text"} placeholder={"Phone Number"} handleChange={(e) => setContact(e.target.value)} />
      <InputField type={"password"} placeholder={"New Password"} handleChange={(e) => setPassword(e.target.value)} />
      <InputField type={"password"} placeholder={"Confirm Password"} handleChange={(e) => setConfirmPassword(e.target.value)} />

      <div className="flex items-center pt-4 w-full justify-between">
        <Button
          label={"Signup"}
          type={"button"}
          onClick={() => handleClick("Signup Button")}
          bgcolor={'bg-[#DB4444]'}
          color={'text-white'}
        />
      </div>
      <p className='text-[#DB4444] text-center text-xs cursor-pointer w-full' onClick={() => setIsLogin(true)}>Do you have an account? Login.</p>

    </div>
  )
}

export default Signup
