import React from 'react'
import Button from '../components/Button/Button' // Reusing the button component

const ProductCard = ({ product }) => {
  // Define colors consistent with the design
  const darkBg = '#1E293B'      // Slightly lighter dark background for the card itself
  const lightAccent = '#3B82F6' // Bright Blue Accent
  const textColor = '#F8FAFC'   // Off-White
  const secondaryTextColor = '#94A3B8' // Light Gray for details

  // Destructure product data for easy access
  const { 
    imageSrc, 
    name, 
    brand, 
    color, 
    size, // Screen size (e.g., 14" or 6.7")
    type, // Laptop/Mobile
    model, 
    category, 
    price // Added price as it's essential for a product card
  } = product

  // Helper function to format specifications
  const SpecItem = ({ label, value }) => (
    <p className="flex justify-between items-center text-sm mb-1">
      <span style={{ color: secondaryTextColor }} className="font-medium">{label}:</span>
      <span style={{ color: textColor }} className="font-semibold">{value}</span>
    </p>
  )

  return (
    <div 
      className="max-w-xs mx-auto min-w-[300px] rounded-xl shadow-2xl overflow-hidden transform transition duration-300 hover:scale-[1.02]"
      style={{ backgroundColor: darkBg, border: `1px solid #334155` }}
    >
      {/* 1. Product Image Section */}
      <div className="h-48 flex items-center justify-center p-4" 
           style={{ backgroundColor: '#0F172A' }}> {/* Even darker background for the image area */}
        {/* Placeholder if imageSrc is not provided */}
        {imageSrc ? (
          <img 
            src={imageSrc} 
            alt={name} 
            className="h-full object-contain transition duration-500 hover:rotate-1" 
          />
        ) : (
          <div className="text-center" style={{ color: secondaryTextColor }}>
            [Image Placeholder for {type}]
          </div>
        )}
      </div>

      {/* 2. Product Details Section */}
      <div className="p-5">
        
        {/* Name and Brand */}
        <h3 className="text-xl font-bold mb-1" style={{ color: textColor }}>{name}</h3>
        <p className="text-sm font-light mb-4" style={{ color: lightAccent }}>{brand} | {category}</p>
        
        {/* Price */}
        {price && (
          <div className="flex justify-between items-center mb-4 border-b pb-3" style={{ borderColor: '#334155' }}>
            <span className="text-2xl font-extrabold" style={{ color: textColor }}>{price}</span>
            <span className="text-sm font-medium" style={{ color: secondaryTextColor }}>{type}</span>
          </div>
        )}

        {/* Specifications List */}
        <div className="space-y-2 mb-6">
          <SpecItem label="Model" value={model} />
          <SpecItem label="Screen/Display" value={size} />
          <SpecItem label="Color" value={color} />
        </div>

        {/* Action Button */}
        <Button 
          text="View Details" 
          style={{ 
            width: '100%',
            backgroundColor: lightAccent, 
            color: darkBg, 
            fontWeight: 'bold',
            padding: '0.75rem',
            borderRadius: '0.5rem',
          }}
        />
      </div>
    </div>
  )
}

export default ProductCard