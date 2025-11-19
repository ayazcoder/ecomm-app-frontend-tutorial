import React from 'react'
import Button from '../components/Button/Button' // Assuming standard Button component

const Hero = () => {
  // Colors defined for a sleek, tech aesthetic
  const darkPrimary = '#0F172A' // Deep Charcoal Background
  const lightAccent = '#3B82F6' // Bright Blue Accent
  const textColor = '#F8FAFC'  // Off-White for Primary Text
  const secondaryTextColor = '#94A3B8' // Light Gray for Secondary Text
  
  return (
    <section 
      className="w-full relative overflow-hidden"
      style={{ 
        backgroundColor: darkPrimary,
        height: 'cal(100px-100vh)',
        backgroundImage: `linear-gradient(135deg, ${darkPrimary} 0%, #1E293B 100%)`
      }}
    >
      {/* Optional: Background Graphic Element (Simulating visual interest without an image file)
        This uses simple CSS circles/shapes.
      */}
      <div 
        className="hidden md:block absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: lightAccent }}
      ></div>
      <div 
        className="hidden md:block absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: lightAccent }}
      ></div>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10'>
        <div className='flex flex-col items-center text-center'>
          
          {/* Main Heading */}
          <h1 
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight"
            style={{ color: textColor }}
          >
            The Future of <span style={{ color: lightAccent }}>Mobility</span>.
          </h1>

          {/* Subheading */}
          <p 
            className="mt-6 text-lg sm:text-xl max-w-3xl"
            style={{ color: secondaryTextColor }}
          >
            Uncompromising performance and sleek design. Explore cutting-edge laptops and the latest generation of mobile technology.
          </p>

          {/* Call-to-Action Buttons */}
          <div className="mt-10 flex justify-center space-x-4 sm:space-x-6">
            
            <Button 
              text="Explore Devices" 
              style={{ 
                backgroundColor: lightAccent, 
                color: darkPrimary, 
                fontWeight: 'bold',
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                transition: 'all 0.3s'
              }}
              className="hover:scale-105" // Assuming Tailwind classes can be used for subtle hover effect
            />
            
            <Button 
              text="Why Choose Us?" 
              style={{ 
                backgroundColor: 'transparent', 
                color: textColor, 
                border: `2px solid ${secondaryTextColor}`, 
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                transition: 'all 0.3s'
              }}
              className="hover:border-white"
            />
          </div>
          
        </div>
      </div>
    </section>
  )
}

export default Hero