import { useState } from 'react'
import { FRIEND_REQUESTS } from '../data/mockData'
import './FriendsPage.css'

export function FriendsPage() {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [requests, setRequests] = useState(FRIEND_REQUESTS)
  const [message, setMessage] = useState('')

  const handleAddFriend = () => {
    setError('')
    const trimmed = code.trim()
    if (!trimmed) {
      setError('Please enter a friend code.')
      return
    }
    if (trimmed.length < 4) {
      setError('Friend codes are at least 4 characters.')
      return
    }
    setMessage('Friend request sent!')
    setCode('')
    setTimeout(() => setMessage(''), 3000)
  }

  const handleAccept = (id: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id))
    setMessage('Friend added!')
    setTimeout(() => setMessage(''), 3000)
  }

  const handleDecline = (id: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id))
    setMessage('Request declined.')
    setTimeout(() => setMessage(''), 3000)
  }

  return (
    <div className="friends-page">
      <h1 className="friends-title">Add Code</h1>

      <section className="add-friend-section">
        <label htmlFor="friend-code" className="sr-only">Friend code</label>
        <input
          id="friend-code"
          type="text"
          className="friend-code-input"
          placeholder="Enter friend code"
          value={code}
          onChange={(e) => { setCode(e.target.value); setError(''); }}
          onKeyDown={(e) => e.key === 'Enter' && handleAddFriend()}
          autoCapitalize="characters"
          autoComplete="off"
        />
        {error && <p className="input-error" role="alert">{error}</p>}
        <button
          type="button"
          className="btn-primary add-friend-btn"
          onClick={handleAddFriend}
        >
          Add Friend
        </button>
      </section>

      {message && <p className="success-message" role="status">{message}</p>}

      <section className="friend-requests-section">
        <h2 className="section-heading">Friend Requests</h2>
        {requests.length === 0 ? (
          <p className="empty-state">No pending friend requests.</p>
        ) : (
          <ul className="request-list">
            {requests.map((r) => (
              <li key={r.id} className="request-card">
                <div className="request-avatar" aria-hidden>{r.avatar || '👤'}</div>
                <div className="request-info">
                  <span className="request-name">{r.name}</span>
                  <span className="request-preview">{r.preview}</span>
                </div>
                <div className="request-actions">
                  <button
                    type="button"
                    className="btn-accept"
                    onClick={() => handleAccept(r.id)}
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    className="btn-decline"
                    onClick={() => handleDecline(r.id)}
                  >
                    Decline
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
