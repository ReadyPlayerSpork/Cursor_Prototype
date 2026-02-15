import { useState } from 'react'
import { LEADERBOARD_DATA } from '../data/mockData'
import './LeaderboardPage.css'

const FILTERS = ['Lifetime', 'This week', 'This game', 'By group chat']

export function LeaderboardPage() {
  const [filter, setFilter] = useState('Lifetime')
  const data = LEADERBOARD_DATA

  return (
    <div className="leaderboard-page">
      <h1 className="leaderboard-title">Leaderboard</h1>
      <p className="leaderboard-desc">See where you rank against friends</p>

      <div className="leaderboard-filters">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <ol className="leaderboard-list">
        {data.map((e) => (
          <li key={e.userId} className={`leaderboard-card ${e.isKing ? 'king' : ''}`}>
            <span className="lb-rank">#{e.rank}</span>
            <div className="lb-info">
              <span className="lb-name">{e.name}</span>
              <span className="lb-record">{e.wins}W - {e.losses}L {e.streak != null && `· ${e.streak} streak`}</span>
            </div>
            <span className="lb-points">{e.points} pts</span>
            {e.isKing && <span className="lb-king" aria-hidden>👑</span>}
          </li>
        ))}
      </ol>
    </div>
  )
}
