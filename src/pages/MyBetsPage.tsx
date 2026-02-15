import { MY_BETS_HISTORY } from '../data/mockData'
import './MyBetsPage.css'

export function MyBetsPage() {
  return (
    <div className="my-bets-page">
      <h1 className="my-bets-title">My Bets</h1>
      <p className="my-bets-desc">Your betting history</p>

      {MY_BETS_HISTORY.length === 0 ? (
        <div className="empty-state-bets">
          <p>No bets yet. Place your first pro-diction from a game!</p>
        </div>
      ) : (
        <ul className="bets-list">
          {MY_BETS_HISTORY.map((b) => (
            <li key={b.id} className="bet-card" data-result={b.result}>
              <div className="bet-card-header">
                <span className="bet-game">{b.game}</span>
                <span className={`bet-result badge-${b.result}`}>{b.result}</span>
              </div>
              <p className="bet-pick">{b.pick}</p>
              <p className="bet-meta">{b.amount} pts · {b.date}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
