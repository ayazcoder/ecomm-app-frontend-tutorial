import React from 'react'

const Button = ({ label, type, bgcolor, color, onClick }) => {
    return (
        <button 
            className={`${color} cursor-pointer text-base font-medium px-6 py-2 rounded ${bgcolor}`} 
            type={type} 
            onClick={onClick}
        >
            {label}
        </button>
    )
}

export default Button
