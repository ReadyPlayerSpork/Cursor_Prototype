import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './OnboardingPage.css'

const SLIDES = [
  { title: 'Welcome to ChatKings', body: 'Make friendly point-based wagers on sports with your friends. No real money — just bragging rights and trash talk.', emoji: '👋' },
  { title: 'Points & strikes', body: 'You have points to bet. Win and you earn more; lose and you get a strike. Too many strikes in one day and you’re locked out until the next day. We’ll always show your strike count before you bet.', emoji: '⚡' },
  { title: 'Group chats', body: 'Create or join group chats around games and teams. Place pro-dictions, take friends’ bets, and see who’s king of the chat.', emoji: '💬' },
  { title: 'Your first bet', body: 'Pick a game, choose a category (winner, spread, over/under), and place your bet. You’ll get a confirmation screen so you never place a bet by accident.', emoji: '🎯' },
]

export function OnboardingPage() {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const slide = SLIDES[step]
  const isLast = step === SLIDES.length - 1

  const handleNext = () => {
    if (isLast) navigate('/')
    else setStep((s) => s + 1)
  }

  const handleSkip = () => navigate('/')

  return (
    <div className="onboarding-page">
      <button type="button" className="onboarding-skip" onClick={handleSkip}>Skip</button>
      <div className="onboarding-slide">
        <span className="onboarding-emoji" aria-hidden>{slide.emoji}</span>
        <h1 className="onboarding-title">{slide.title}</h1>
        <p className="onboarding-body">{slide.body}</p>
      </div>
      <div className="onboarding-dots">
        {SLIDES.map((_, i) => (
          <span key={i} className={`dot ${i === step ? 'active' : ''}`} aria-hidden />
        ))}
      </div>
      <button type="button" className="onboarding-next" onClick={handleNext}>
        {isLast ? 'Get started' : 'Next'}
      </button>
    </div>
  )
}
