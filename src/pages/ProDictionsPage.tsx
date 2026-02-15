import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { LiveBadge } from '../components/LiveBadge'
import { CURRENT_USER } from '../data/mockData'
import { BetConfirmationModal } from '../components/BetConfirmationModal'
import './ProDictionsPage.css'

const CATEGORIES = [
  { id: 'winner', title: 'Winner', helper: 'Pick who wins the game', options: ['BYU', 'Houston'] },
  { id: 'score', title: 'Score', helper: 'Predict the point spread', options: ['BYU -3', 'Houston +3', 'BYU -7', 'Houston +7'] },
  { id: 'overunder', title: 'Over/Under', helper: 'Will the total points be over or under?', options: ['Over 52.5', 'Under 52.5', 'Over 48', 'Under 48'] },
  { id: 'player', title: 'Player Predictions (Premium)', helper: 'Player-specific stat predictions', premium: true, options: [] },
]

export function ProDictionsPage() {
  const { gameId } = useParams<{ gameId: string }>()
  const gameTitle = gameId === 'g1' ? 'Bears @ Eagles' : gameId === 'g2' ? 'Clippers @ Knicks' : 'BYU v Houston'
  const [openCategory, setOpenCategory] = useState<string | null>(null)
  const [selectedBet, setSelectedBet] = useState<{ category: string; option: string; amount: number } | null>(null)
  const { pointsAvailable, pointsLocked, strikes, maxStrikes } = CURRENT_USER
  const isLastStrike = strikes >= maxStrikes - 1

  const handleSelectOption = (categoryId: string, option: string) => {
    setSelectedBet({ category: categoryId, option, amount: 20 })
  }

  const handleConfirmBet = () => {
    setSelectedBet(null)
    // In real app: submit bet, show success
  }

  return (
    <div className="prodict-page">
      <div className="prodict-game-card">
        <h1 className="prodict-matchup">{gameTitle}</h1>
        <p className="prodict-meta">Football · 9/22/26 · 6:00 PM</p>
        <div className="prodict-live-row">
          <LiveBadge />
          <span className="prodict-score">BYU 21 - Houston 17</span>
        </div>
        <div className="prodict-game-actions">
          <button type="button" className="prodict-btn" onClick={() => {}}>Game stats</button>
          <a href="#watch" className="prodict-link">Watch game</a>
        </div>
      </div>

      <section className="prodict-balance-section">
        <h2 className="prodict-balance-label">Your point balance</h2>
        <div className="prodict-balance-value">{pointsAvailable} pts</div>
        <div className="prodict-balance-detail">Locked in pending bets: {pointsLocked} pts</div>
      </section>

      <section className="prodict-strikes-section">
        <span className="prodict-strikes-label">Strikes today:</span>
        <div className="prodict-strikes-visual" aria-label={`${strikes} of ${maxStrikes} strikes`}>
          {Array.from({ length: maxStrikes }).map((_, i) => (
            <span key={i} className={i < strikes ? 'strike-used' : 'strike-available'}>
              ⚡
            </span>
          ))}
        </div>
        {isLastStrike && (
          <p className="prodict-strike-warning" role="alert">
            ⚠️ Last bet available today — use wisely!
          </p>
        )}
      </section>

      <h2 className="prodict-categories-title">Betting categories</h2>
      <div className="prodict-accordion">
        {CATEGORIES.map((cat) => (
          <div key={cat.id} className="prodict-accordion-item">
            <button
              type="button"
              className="prodict-accordion-head"
              onClick={() => setOpenCategory(openCategory === cat.id ? null : cat.id)}
              aria-expanded={openCategory === cat.id}
            >
              <span>{cat.title}</span>
              {cat.premium && <span className="premium-badge">Premium</span>}
              <span className="accordion-chevron">{openCategory === cat.id ? '▼' : '▶'}</span>
            </button>
            {openCategory === cat.id && (
              <div className="prodict-accordion-body">
                <p className="accordion-helper">{cat.helper}</p>
                {cat.options.length > 0 ? (
                  <div className="accordion-options">
                    {cat.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className="accordion-option"
                        onClick={() => handleSelectOption(cat.id, opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="premium-upsell">Upgrade for player predictions.</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedBet && (
        <BetConfirmationModal
          bet={selectedBet}
          onConfirm={handleConfirmBet}
          onCancel={() => setSelectedBet(null)}
        />
      )}
    </div>
  )
}
