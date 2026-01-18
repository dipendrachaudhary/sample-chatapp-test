import { useEffect, useState } from 'react'

function AnimatedBackground() {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    // Create particles for background animation
    const particleArray = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 8 + Math.random() * 4,
      size: 2 + Math.random() * 3
    }))
    setParticles(particleArray)
  }, [])

  return (
    <div className="particles">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.left}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
            width: `${particle.size}px`,
            height: `${particle.size}px`
          }}
        />
      ))}
    </div>
  )
}

export default AnimatedBackground