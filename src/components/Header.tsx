import { useNavigate } from 'react-router-dom'
import './Header.css'

type HeaderProps = {
  onMenuClick: () => void
  onHomeClick: () => void
  showBack?: boolean
  onBackClick?: () => void
}

export function Header({ onMenuClick, onHomeClick, showBack, onBackClick }: HeaderProps) {
  const navigate = useNavigate()
  return (
    <header className="header safe-top">
      <div className="header-inner">
        {showBack ? (
          <button
            type="button"
            className="header-btn header-back"
            onClick={onBackClick}
            aria-label="Go back"
          >
            ←
          </button>
        ) : (
          <button
            type="button"
            className="header-logo"
            onClick={() => navigate('/')}
            aria-label="ChatKings home"
          >
            ChatKings
          </button>
        )}
        <button
          type="button"
          className="header-btn header-menu"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <span className="hamburger" aria-hidden>☰</span>
        </button>
      </div>
      {showBack && (
        <button
          type="button"
          className="header-home-icon"
          onClick={onHomeClick}
          aria-label="Go to home"
        >
          🏠
        </button>
      )}
    </header>
  )
}
