import { Link } from 'react-router-dom'
import './HowToPlayPage.css'

export function HowToPlayPage() {
  return (
    <div className="how-to-play-page">
      <h1 className="how-title">How to Play</h1>
      <p className="how-intro">Friendly point-based wagers with friends. No real money — just bragging rights.</p>
      <p className="how-tutorial-link"><Link to="/onboarding">New? See the tutorial</Link></p>
      <p className="how-tutorial-link"><a href="/onboarding">New? See the tutorial</a></p>

      <section className="how-section">
        <h2 className="how-section-title">Point system</h2>
        <ul className="how-list">
          <li>You start with points. Use them to place bets in your group chats.</li>
          <li>Win a bet → you earn the points from everyone who took the other side.</li>
          <li>Lose a bet → you lose the points you wagered.</li>
          <li>Points are per group chat. Your total and &quot;king&quot; status are based on each chat.</li>
        </ul>
      </section>

      <section className="how-section">
        <h2 className="how-section-title">Strike system</h2>
        <ul className="how-list">
          <li>You get a limited number of losing bets per day (e.g. 3 strikes).</li>
          <li>Each losing bet = 1 strike. When you hit the limit, you can&apos;t place new bets until the next day.</li>
          <li>Strikes reset on a schedule (e.g. daily). We&apos;ll show your strike count before you confirm a bet.</li>
          <li>This keeps things fair and prevents runaway losses in one day.</li>
        </ul>
      </section>

      <section className="how-section">
        <h2 className="how-section-title">Fair play</h2>
        <ul className="how-list">
          <li>Bets are between friends in the same group chat. No strangers.</li>
          <li>Pro-dictions lock before game time. No editing after the game starts.</li>
          <li>Results are based on official game outcomes. No disputes — we use the same stats everyone can see.</li>
        </ul>
      </section>
    </div>
  )
}
