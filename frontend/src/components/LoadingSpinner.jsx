function LoadingSpinner({ size = 'md', text = 'Loading...', type = 'spinner' }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8', 
    lg: 'w-12 h-12'
  }

  if (type === 'dots') {
    return (
      <div className="loading">
        <div className="loading-dots">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
        {text && <p style={{ marginTop: 'var(--space-4)' }}>{text}</p>}
      </div>
    )
  }

  if (type === 'shimmer') {
    return (
      <div className="users-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton-card">
            <div className="skeleton-avatar shimmer"></div>
            <div className="skeleton-line shimmer long"></div>
            <div className="skeleton-line shimmer medium"></div>
            <div className="skeleton-line shimmer short"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="loading">
      <div className={`spinner ${sizeClasses[size]}`}></div>
      {text && <p style={{ marginTop: 'var(--space-4)' }}>{text}</p>}
    </div>
  )
}

export default LoadingSpinner