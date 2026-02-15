import './LiveBadge.css'

export function LiveBadge() {
  return (
    <span className="live-badge" aria-label="Live">
      <span className="live-dot" />
      <span>Live</span>
    </span>
  )
}
