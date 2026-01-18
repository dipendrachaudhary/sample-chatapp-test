function TypingIndicator({ userName = 'Someone' }) {
  return (
    <div className="message other">
      <div className="typing-indicator">
        <span style={{ fontSize: '0.875rem', color: 'var(--gray-600)', marginRight: 'var(--space-2)' }}>
          {userName} is typing
        </span>
        <div className="typing-dot"></div>
        <div className="typing-dot"></div>
        <div className="typing-dot"></div>
      </div>
    </div>
  )
}

export default TypingIndicator