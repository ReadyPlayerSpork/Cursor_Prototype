import { CURRENT_USER } from '../data/mockData'
import './KingStatusPage.css'

export function KingStatusPage() {
  const { pointsTotal, pointsAvailable, pointsLocked, winStreak, chatsAsKing } = CURRENT_USER

  return (
    <div className="king-status-page">
      <div className="king-hero">
        <span className="king-crown" aria-hidden>👑</span>
        <h1 className="king-title">King Status</h1>
        <p className="king-subtitle">Your stats & bragging rights</p>
      </div>

      <div className="king-stats-grid">
        <div className="king-stat-card">
          <span className="king-stat-value">{pointsTotal}</span>
          <span className="king-stat-label">Total points</span>
        </div>
        <div className="king-stat-card">
          <span className="king-stat-value">{pointsAvailable}</span>
          <span className="king-stat-label">Available to bet</span>
        </div>
        <div className="king-stat-card">
          <span className="king-stat-value">{pointsLocked}</span>
          <span className="king-stat-label">Locked in bets</span>
        </div>
        <div className="king-stat-card highlight">
          <span className="king-stat-value">{winStreak}</span>
          <span className="king-stat-label">Current win streak</span>
        </div>
        <div className="king-stat-card highlight">
          <span className="king-stat-value">👑 {chatsAsKing}</span>
          <span className="king-stat-label">Chats you&apos;re king</span>
        </div>
      </div>

      <section className="king-achievements">
        <h2 className="king-section-title">Achievements</h2>
        <ul className="achievement-list">
          <li className="achievement-item">🏆 12 wins this season</li>
          <li className="achievement-item">🔥 3-game win streak</li>
          <li className="achievement-item">👑 King in 2 group chats</li>
        </ul>
      </section>
    </div>
  )
}
