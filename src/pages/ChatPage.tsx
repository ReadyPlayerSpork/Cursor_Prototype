import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { LiveBadge } from '../components/LiveBadge'
import { GROUPCHATS, CHAT_MESSAGES_BYU_UTAH, CHAT_MESSAGES_BEARS } from '../data/mockData'
import './ChatPage.css'

const CHAT_THEMES: Record<string, { left: string; right: string; bg: string }> = {
  c1: { left: 'rgba(0, 45, 98, 0.4)', right: 'rgba(204, 0, 0, 0.4)', bg: 'linear-gradient(180deg, rgba(0,45,98,0.08) 0%, rgba(204,0,0,0.08) 100%)' },
  c2: { left: 'rgba(11, 22, 42, 0.5)', right: 'rgba(255, 184, 28, 0.4)', bg: 'linear-gradient(180deg, rgba(11,22,42,0.1) 0%, rgba(255,184,28,0.08) 100%)' },
}

export function ChatPage() {
  const { chatId } = useParams<{ chatId: string }>()
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const chat = GROUPCHATS.find((c) => c.id === chatId)
  const theme = (chatId && CHAT_THEMES[chatId]) || CHAT_THEMES.c1
  const messages = chatId === 'c2' ? CHAT_MESSAGES_BEARS : CHAT_MESSAGES_BYU_UTAH
  const gameTitle = chatId === 'c2' ? 'Bears vs Packers NFL Football' : 'BYU vs UTAH COLLEGE FOOTBALL'

  if (!chat) return <div className="chat-page"><p>Chat not found.</p></div>

  return (
    <div className="chat-page" style={{ background: theme.bg } as React.CSSProperties}>
      <div className="chat-top-bar">
        <div className="chat-game-info">
          <span className="chat-current-label">Current Game</span>
          <LiveBadge />
          <h2 className="chat-game-title">{gameTitle}</h2>
          <div className="chat-game-actions">
            <button type="button" className="chat-action-btn" onClick={() => {}}>View score</button>
            <a href="#watch" className="chat-action-link">Watch game</a>
          </div>
        </div>
        <button
          type="button"
          className="chat-info-btn"
          onClick={() => navigate(`/chat/${chatId}/info`)}
          aria-label="Group chat info"
        >
          ℹ️
        </button>
      </div>

      <div className="chat-messages">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`chat-msg ${m.isOwn ? 'own' : 'other'}`}
            data-type={m.type}
          >
            <div className="chat-msg-bubble" style={m.isOwn ? { background: theme.right } : { background: theme.left }}>
              <div className="chat-msg-header">
                <span className="chat-msg-name">{m.userName}</span>
                {m.hasBet && <span className="chat-msg-bet-icon" aria-label="Has active bet">⭐</span>}
              </div>
              <p className="chat-msg-text">{m.text}</p>
              {m.type === 'bet_proposal' && m.betDetails && (
                <div className="chat-bet-actions">
                  <button type="button" className="take-bet-btn" onClick={() => {}}>Take Bet</button>
                </div>
              )}
              {m.type === 'bet_result' && m.points !== undefined && (
                <div className="chat-result-celebration">🏆 +{m.points} pts</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="chat-points-bar">
        <span className="chat-points-label">Your points in this chat:</span>
        <strong className="chat-points-value">120 pts</strong>
      </div>

      <div className="chat-input-row">
        <input
          type="text"
          className="chat-input"
          placeholder="Message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="Message"
        />
        <button type="button" className="chat-options-btn" aria-label="Options">⋯</button>
        <button type="button" className="chat-send-btn" aria-label="Send">Send</button>
      </div>

      <button type="button" className="chat-fab" aria-label="Quick actions">+</button>
    </div>
  )
}
