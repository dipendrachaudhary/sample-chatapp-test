import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const handleUsersClick = () => {
    navigate('/users')
  }

  const getInitials = (email) => {
    return email ? email.charAt(0).toUpperCase() : '?'
  }

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo" onClick={handleUsersClick} style={{ cursor: 'pointer' }}>
          <div className="logo-icon">💬</div>
          <span>ChatApp</span>
        </div>
        <div className="user-info">
          <div className="user-avatar">
            {getInitials(user?.email)}
          </div>
          <div>
            <div className="user-email">{user?.email}</div>
          </div>
          <button className="btn btn-ghost" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header