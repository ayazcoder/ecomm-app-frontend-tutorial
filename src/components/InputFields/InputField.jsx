import React from 'react'

const InputField = ({ placeholder, type, handleChange }) => {
    return (
        <div className="input-fields w-full">
            <input onChange={handleChange} class="text-sm appearance-none bg-transparent border-b border-[#7D8184] w-full text-[#7D8184] mr-3 py-1 px-0 leading-tight focus:outline-none" type={type} placeholder={placeholder} aria-label="Email" />
        </div>
    )
}

export default InputField
