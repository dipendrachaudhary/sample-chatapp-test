function DecorativeShapes() {
  return (
    <div className="decorative-shapes">
      <div className="shape shape-1"></div>
      <div className="shape shape-2"></div>
      <div className="shape shape-3"></div>
      <div className="shape shape-4"></div>
      
      {/* Additional floating elements */}
      <div 
        style={{
          position: 'absolute',
          top: '30%',
          left: '5%',
          width: '20px',
          height: '20px',
          background: 'linear-gradient(45deg, var(--primary-300), var(--primary-400))',
          borderRadius: '50%',
          opacity: 0.2,
          animation: 'floatShape 4s ease-in-out infinite'
        }}
      />
      <div 
        style={{
          position: 'absolute',
          top: '60%',
          right: '8%',
          width: '15px',
          height: '15px',
          background: 'linear-gradient(45deg, var(--success-400), var(--success-500))',
          borderRadius: '50%',
          opacity: 0.3,
          animation: 'floatShape 6s ease-in-out infinite reverse'
        }}
      />
      <div 
        style={{
          position: 'absolute',
          top: '80%',
          left: '15%',
          width: '25px',
          height: '25px',
          background: 'linear-gradient(45deg, var(--warning-400), var(--warning-500))',
          borderRadius: '50%',
          opacity: 0.15,
          animation: 'floatShape 5s ease-in-out infinite'
        }}
      />
    </div>
  )
}

export default DecorativeShapes