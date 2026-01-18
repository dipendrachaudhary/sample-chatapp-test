import { useState } from 'react'

function AnimatedButton({ 
  children, 
  onClick, 
  className = '', 
  disabled = false, 
  loading = false,
  type = 'button',
  variant = 'primary',
  size = 'md',
  ...props 
}) {
  const [isClicked, setIsClicked] = useState(false)

  const handleClick = (e) => {
    if (disabled || loading) return
    
    setIsClicked(true)
    setTimeout(() => setIsClicked(false), 300)
    
    if (onClick) {
      onClick(e)
    }
  }

  const baseClasses = 'btn elastic'
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost'
  }
  const sizeClasses = {
    sm: '',
    md: '',
    lg: 'btn-lg'
  }

  const classes = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className,
    isClicked ? 'animate-bounce' : '',
    loading ? 'loading-border' : ''
  ].filter(Boolean).join(' ')

  return (
    <button
      type={type}
      className={classes}
      onClick={handleClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <div className="spinner" style={{ width: '16px', height: '16px' }}></div>
          Loading...
        </>
      ) : (
        children
      )}
    </button>
  )
}

export default AnimatedButton