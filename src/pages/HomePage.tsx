import { useNavigate } from 'react-router-dom'
import { LiveBadge } from '../components/LiveBadge'
import { LIVE_GAMES, GROUPCHATS, FOLLOWED_EVENTS } from '../data/mockData'
import './HomePage.css'

export function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="home">
      {/* Live Games - prominent at top */}
      <section className="home-section live-games-section">
        <div className="section-banner live-banner">
          <h2 className="section-title">
            <LiveBadge /> Live Games
          </h2>
          <p className="watch-hint">Tap a game for scores & how to watch</p>
        </div>
        <div className="live-games-scroll" role="list">
          {LIVE_GAMES.map((g) => (
            <article
              key={g.id}
              className="live-game-card"
              role="listitem"
              onClick={() => navigate(`/game/${g.id}`)}
            >
              <div className="live-game-title">{g.title}</div>
              {g.score && <div className="live-game-score">{g.score}</div>}
              {g.watchInfo && <div className="live-game-watch">📺 {g.watchInfo}</div>}
              <button
                type="button"
                className="link-button"
                onClick={(e) => { e.stopPropagation(); navigate(`/game/${g.id}`); }}
              >
                View game & bet →
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* My Groupchats - at top of main content */}
      <section className="home-section">
        <h2 className="section-title tab-title">My Groupchats</h2>
        <div className="groupchat-grid">
          {GROUPCHATS.map((c) => (
            <article
              key={c.id}
              className="groupchat-card"
              onClick={() => navigate(`/chat/${c.id}`)}
            >
              <div className="groupchat-image">{c.imagePlaceholder || '💬'}</div>
              <div className="groupchat-info">
                <h3 className="groupchat-name">{c.name}</h3>
                <p className="groupchat-desc">{c.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Followed Events with filters and quick bet */}
      <section className="home-section">
        <h2 className="section-title tab-title">Followed Events</h2>
        <div className="event-filters">
          <button type="button" className="filter-pill">Live Now</button>
          <button type="button" className="filter-pill active">Today&apos;s Games</button>
          <button type="button" className="filter-pill">All</button>
        </div>
        <div className="events-grid">
          {FOLLOWED_EVENTS.map((e) => (
            <article
              key={e.id}
              className="event-card"
              onClick={() => navigate(`/game/${e.id}`)}
            >
              <div className="event-card-image" />
              <div className="event-card-info">
                <h3 className="event-card-title">{e.title}</h3>
                <p className="event-card-meta">{e.sport} · {e.date}</p>
                <button
                  type="button"
                  className="quick-bet-btn"
                  onClick={(ev) => { ev.stopPropagation(); navigate(`/game/${e.id}`); }}
                >
                  Bet now
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
