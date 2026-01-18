import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'

function Users() {
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  
  const navigate = useNavigate()

  useEffect(() => {
    fetchUsers()
  }, [])

  useEffect(() => {
    // Filter users based on search term
    if (searchTerm.trim() === '') {
      setFilteredUsers(users)
    } else {
      const filtered = users.filter(user =>
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredUsers(filtered)
    }
  }, [users, searchTerm])

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users')
      setUsers(response.data.users)
      setFilteredUsers(response.data.users)
    } catch (error) {
      setError('Failed to fetch users')
      console.error('Fetch users error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUserClick = async (user) => {
    try {
      const response = await api.post('/chats', { otherUserId: user.id })
      navigate(`/chat/${response.data.chatId}`, { 
        state: { otherUser: response.data.otherUser } 
      })
    } catch (error) {
      setError('Failed to create chat')
      console.error('Create chat error:', error)
    }
  }

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
  }

  const getInitials = (email) => {
    return email ? email.charAt(0).toUpperCase() : '?'
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (loading) {
    return <LoadingSpinner type="shimmer" text="Loading amazing people..." />
  }

  return (
    <div className="container">
      <div className="mb-6">
        <h1 className="gradient-text" style={{ fontSize: '2rem', fontWeight: '700', marginBottom: 'var(--space-2)' }}>
          People
        </h1>
        <p style={{ color: 'var(--gray-600)', fontSize: '1.1rem' }}>
          Connect with others and start conversations
        </p>
      </div>

      <div className="search-container">
        <div className="search-icon">🔍</div>
        <input
          type="text"
          placeholder="Search people by email..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="search-input hover-lift"
        />
      </div>

      {error && (
        <div className="error mb-4">
          <span>⚠️</span>
          {error}
        </div>
      )}

      {filteredUsers.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">👥</div>
          <h3 className="empty-state-title">
            {searchTerm ? 'No users found' : 'No other users yet'}
          </h3>
          <p className="empty-state-description">
            {searchTerm 
              ? 'Try adjusting your search terms' 
              : 'Be the first to invite others to join!'
            }
          </p>
        </div>
      ) : (
        <div className="users-grid">
          {filteredUsers.map((user, index) => (
            <div
              key={user.id}
              className="user-card hover-lift"
              onClick={() => handleUserClick(user)}
              style={{ 
                animationDelay: `${index * 0.1}s`,
                opacity: 0,
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`
              }}
            >
              <div className="user-card-header">
                <div className="user-card-avatar glow">
                  {getInitials(user.email)}
                </div>
                <div className="user-card-info">
                  <h3>{user.email}</h3>
                  <div className="user-card-meta">
                    Joined {formatDate(user.created_at)}
                  </div>
                </div>
              </div>
              <div className="user-card-status">
                <div className="status-dot"></div>
                Available
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Users