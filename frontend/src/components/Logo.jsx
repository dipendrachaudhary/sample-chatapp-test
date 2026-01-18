import { useState, useEffect } from 'react'

function Logo({ size = 'md', animated = false, showText = true }) {
  const [mounted, setMounted] = useState(true) // Always mounted

  const sizeClasses = {
    sm: { width: '32px', height: '32px', fontSize: '1rem' },
    md: { width: '64px', height: '64px', fontSize: '1.5rem' },
    lg: { width: '80px', height: '80px', fontSize: '2rem' }
  }

  const textSizes = {
    sm: '1rem',
    md: '1.5rem', 
    lg: '2rem'
  }

  return (
    <div className="flex items-center gap-4">
      <div 
        className="auth-logo" // Remove animated class
        style={sizeClasses[size]}
      >
        <span style={{ fontSize: sizeClasses[size].fontSize }}>💬</span>
        
        {/* Remove decorative animated elements */}
      </div>
      
      {showText && (
        <span 
          className="font-bold" // Remove gradient-text class
          style={{ fontSize: textSizes[size], color: 'var(--primary-600)' }}
        >
          ChatApp
        </span>
      )}
    </div>
  )
}

export default Logo