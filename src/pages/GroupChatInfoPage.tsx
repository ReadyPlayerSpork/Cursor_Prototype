import { useParams, useNavigate } from 'react-router-dom'
import { GROUPCHATS, LEADERBOARD_DATA } from '../data/mockData'
import './GroupChatInfoPage.css'

export function GroupChatInfoPage() {
  const { chatId } = useParams<{ chatId: string }>()
  const navigate = useNavigate()
  const chat = GROUPCHATS.find((c) => c.id === chatId)

  if (!chat) return <div className="group-info-page"><p>Chat not found.</p></div>

  return (
    <div className="group-info-page">
      <div className="group-info-header">
        <div className="group-info-avatar">{chat.imagePlaceholder || '💬'}</div>
        <h1 className="group-info-name">{chat.name}</h1>
        <p className="group-info-desc">{chat.description}</p>
      </div>

      <section className="group-info-section">
        <h2 className="group-info-section-title">Members</h2>
        <ul className="member-list">
          <li className="member-item"><span className="member-avatar">👤</span> You</li>
          <li className="member-item"><span className="member-avatar">👤</span> Andy</li>
          <li className="member-item"><span className="member-avatar">👤</span> Joe</li>
        </ul>
        <button type="button" className="btn-invite">Invite members</button>
      </section>

      <section className="group-info-section">
        <h2 className="group-info-section-title">Leaderboard (this chat)</h2>
        <ol className="chat-leaderboard">
          {LEADERBOARD_DATA.map((e) => (
            <li key={e.userId} className="leaderboard-row">
              <span className="rank">#{e.rank}</span>
              <span className="name">{e.name}</span>
              <span className="points">{e.points} pts</span>
              {e.isKing && <span className="king-badge">👑</span>}
            </li>
          ))}
        </ol>
      </section>

      <section className="group-info-section">
        <h2 className="group-info-section-title">Point balances</h2>
        <ul className="balances-list">
          <li>You: <strong>120 pts</strong></li>
          <li>Andy: <strong>95 pts</strong></li>
          <li>Joe: <strong>80 pts</strong></li>
        </ul>
      </section>

      <section className="group-info-section">
        <h2 className="group-info-section-title">Chat settings</h2>
        <button type="button" className="settings-btn">Notifications</button>
        <button type="button" className="settings-btn">Leave chat</button>
      </section>

      <button
        type="button"
        className="btn-back-to-chat"
        onClick={() => navigate(`/chat/${chatId}`)}
      >
        Back to chat
      </button>
    </div>
  )
}
