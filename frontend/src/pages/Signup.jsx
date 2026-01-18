import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

function Signup() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  
  const { signup } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Client-side validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)

    const result = await signup(formData.email, formData.password)
    
    if (result.success) {
      navigate('/users')
    } else {
      setError(result.error)
    }
    
    setLoading(false)
  }

  return (
    <div className="auth-container">
      <div className="auth-header">
        <div className="auth-logo">💬</div>
        <h1 className="auth-title">Create account</h1>
        <div className="typewriter-container">
          <p className="auth-subtitle">
            Join our community and start chatting
          </p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email" className="form-label">Email address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`form-input ${error ? 'error' : ''}`}
            placeholder="Enter your email"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`form-input ${error ? 'error' : ''}`}
            placeholder="Create a password"
            required
            disabled={loading}
            minLength="6"
          />
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword" className="form-label">Confirm password</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={`form-input ${error ? 'error' : ''}`}
            placeholder="Confirm your password"
            required
            disabled={loading}
            minLength="6"
          />
        </div>

        {error && (
          <div className="error">
            <span>⚠️</span>
            {error}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary btn-full btn-lg mt-4"
          disabled={loading}
        >
          {loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>

      <p className="text-center text-sm mt-4" style={{ color: 'var(--gray-600)' }}>
        Already have an account?{' '}
        <Link to="/login" className="link">
          Sign in here
        </Link>
      </p>
    </div>
  )
}

export default Signup