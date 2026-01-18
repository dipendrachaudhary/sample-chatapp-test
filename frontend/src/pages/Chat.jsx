import { useState, useEffect, useRef } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/api'

function Chat() {
  const { chatId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [otherUser, setOtherUser] = useState(location.state?.otherUser || null)
  const [isTyping, setIsTyping] = useState(false)
  const [showTyping, setShowTyping] = useState(false)
  
  const messagesEndRef = useRef(null)
  const messageInputRef = useRef(null)
  const typingTimeoutRef = useRef(null)

  useEffect(() => {
    if (chatId) {
      fetchMessages()
      // Set up polling for new messages (in a real app, you'd use WebSockets)
      const interval = setInterval(fetchMessages, 2000)
      return () => clearInterval(interval)
    }
  }, [chatId])

  useEffect(() => {
    scrollToBottom()
  }, [messages, showTyping])

  // Simulate typing indicator
  useEffect(() => {
    if (newMessage.length > 0 && !isTyping) {
      setIsTyping(true)
      // In a real app, you'd send typing status to other users via WebSocket
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }

    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false)
    }, 1000)

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
      }
    }
  }, [newMessage, isTyping])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const fetchMessages = async () => {
    try {
      const response = await api.get(`/chats/${chatId}/messages`)
      setMessages(response.data.messages)
      
      // If we don't have other user info, derive it from messages
      if (!otherUser && response.data.messages.length > 0) {
        const firstOtherMessage = response.data.messages.find(
          msg => msg.sender_id !== user.id
        )
        if (firstOtherMessage) {
          setOtherUser({
            id: firstOtherMessage.sender_id,
            email: firstOtherMessage.sender_email
          })
        }
      }
    } catch (error) {
      setError('Failed to fetch messages')
      console.error('Fetch messages error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    
    if (!newMessage.trim() || sending) return

    setSending(true)
    setError('')

    try {
      const response = await api.post('/messages', {
        chatId: parseInt(chatId),
        content: newMessage.trim()
      })

      // Add the new message to the list
      setMessages(prev => [...prev, response.data.message])
      setNewMessage('')
      
      // Focus back on input
      messageInputRef.current?.focus()
    } catch (error) {
      setError('Failed to send message')
      console.error('Send message error:', error)
    } finally {
      setSending(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage(e)
    }
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const getInitials = (email) => {
    return email ? email.charAt(0).toUpperCase() : '?'
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        Loading conversation...
      </div>
    )
  }

  return (
    <div className="container">
      <div className="chat-container">
        <div className="chat-header">
          <button
            className="chat-back-btn"
            onClick={() => navigate('/users')}
            title="Back to users"
          >
            ←
          </button>
          <div className="user-card-avatar" style={{ width: '40px', height: '40px' }}>
            {getInitials(otherUser?.email)}
          </div>
          <div className="chat-header-info">
            <div className="chat-header-title">
              {otherUser?.email || 'Unknown User'}
            </div>
            <div className="chat-header-subtitle">
              {messages.length > 0 ? `${messages.length} messages` : 'Start a conversation'}
            </div>
          </div>
          <div className="user-card-status" style={{ fontSize: '0.75rem' }}>
            <div className="status-dot"></div>
            Online
          </div>
        </div>

        <div className="messages-container">
          {messages.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">💬</div>
              <h3 className="empty-state-title">No messages yet</h3>
              <p className="empty-state-description">
                Start the conversation by sending a message below
              </p>
            </div>
          ) : (
            <>
              {messages.map((message, index) => (
                <div
                  key={message.id}
                  className={`message ${message.sender_id === user.id ? 'own' : 'other'}`}
                >
                  <div className="message-bubble">
                    {message.content}
                  </div>
                  <div className="message-time">
                    {formatTime(message.created_at)}
                  </div>
                </div>
              ))}
              
              {/* Remove typing indicator for now */}
              {showTyping && (
                <div className="message other">
                  <div className="message-bubble">
                    <span style={{ opacity: 0.6 }}>typing...</span>
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>

        {error && (
          <div className="error" style={{ padding: '10px 20px' }}>
            <span>⚠️</span>
            {error}
          </div>
        )}

        <form onSubmit={handleSendMessage} className="message-input-container">
          <textarea
            ref={messageInputRef}
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="message-input"
            disabled={sending}
            maxLength={1000}
            rows={1}
            style={{ resize: 'none' }}
          />
          <button
            type="submit"
            className="send-btn"
            disabled={!newMessage.trim() || sending}
            title="Send message"
          >
            {sending ? '⏳' : '➤'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Chat