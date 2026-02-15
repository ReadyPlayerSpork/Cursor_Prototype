import { useNavigate } from 'react-router-dom'
import { CURRENT_USER } from '../data/mockData'
import './MenuPage.css'

const menuItems = [
  { path: '/king-status', label: 'King Status', icon: '👑', description: 'Your stats & bragging rights' },
  { path: '/my-bets', label: 'My Bets', icon: '📋', description: 'Betting history' },
  { path: '/leaderboard', label: 'Leaderboard', icon: '🏆', description: 'Rankings vs friends' },
  { path: '/how-to-play', label: 'How to Play', icon: '📖', description: 'Rules & point system' },
  { path: '/create-chat', label: 'Create a Chat', icon: '➕', description: 'Start a new group chat' },
]

export function MenuPage() {
  const navigate = useNavigate()
  const { pointsTotal, winStreak, chatsAsKing } = CURRENT_USER

  return (
    <div className="menu-page">
      <div className="menu-king-hero">
        <h2 className="menu-king-title">King Status</h2>
        <div className="menu-king-stats">
          <div className="stat-block">
            <span className="stat-value">{pointsTotal}</span>
            <span className="stat-label">Total points</span>
          </div>
          <div className="stat-block">
            <span className="stat-value">{winStreak}</span>
            <span className="stat-label">Win streak</span>
          </div>
          <div className="stat-block highlight">
            <span className="stat-value">👑 {chatsAsKing}</span>
            <span className="stat-label">Chats you&apos;re king</span>
          </div>
        </div>
        <button
          type="button"
          className="menu-king-cta"
          onClick={() => navigate('/king-status')}
        >
          View full stats
        </button>
      </div>

      <nav className="menu-nav" aria-label="Main menu">
        <ul className="menu-list">
          {menuItems.map((item) => (
            <li key={item.path}>
              <button
                type="button"
                className="menu-item"
                onClick={() => navigate(item.path)}
              >
                <span className="menu-item-icon" aria-hidden>{item.icon}</span>
                <div className="menu-item-text">
                  <span className="menu-item-label">{item.label}</span>
                  <span className="menu-item-desc">{item.description}</span>
                </div>
                <span className="menu-item-arrow" aria-hidden>→</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="menu-footer">
        <button
          type="button"
          className="menu-link"
          onClick={() => navigate('/friends')}
        >
          Friends
        </button>
        <button
          type="button"
          className="menu-link"
          onClick={() => navigate('/onboarding')}
        >
          Tutorial
        </button>
      </div>
    </div>
  )
}
