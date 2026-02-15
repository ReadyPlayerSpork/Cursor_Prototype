import { createPortal } from 'react-dom'
import './BetConfirmationModal.css'

type BetConfirmationModalProps = {
  bet: { category: string; option: string; amount: number }
  onConfirm: () => void
  onCancel: () => void
}

export function BetConfirmationModal({ bet, onConfirm, onCancel }: BetConfirmationModalProps) {
  const content = (
    <div className="bet-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="bet-modal-title">
      <div className="bet-modal">
        <h2 id="bet-modal-title" className="bet-modal-title">Are you sure?</h2>
        <p className="bet-modal-desc">Review your bet before confirming.</p>
        <dl className="bet-modal-details">
          <dt>Category</dt>
          <dd>{bet.category}</dd>
          <dt>Your pick</dt>
          <dd>{bet.option}</dd>
          <dt>Points to wager</dt>
          <dd><strong>{bet.amount} pts</strong></dd>
        </dl>
        <div className="bet-modal-actions">
          <button type="button" className="bet-modal-cancel" onClick={onCancel}>Go Back</button>
          <button type="button" className="bet-modal-confirm" onClick={onConfirm}>Confirm Bet</button>
        </div>
      </div>
    </div>
  )
  return createPortal(content, document.body)
}
