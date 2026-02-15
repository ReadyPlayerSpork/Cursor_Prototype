export type Game = {
  id: string
  title: string
  sport: string
  date: string
  time?: string
  isLive: boolean
  score?: string
  watchInfo?: string
  teamColors?: { primary: string; secondary: string }
}

export type GroupChat = {
  id: string
  name: string
  description: string
  gameIds: string[]
  imagePlaceholder?: string
}

export type FriendRequest = {
  id: string
  name: string
  avatar?: string
  preview: string
}

export type ChatMessage = {
  id: string
  userId: string
  userName: string
  hasBet: boolean
  text: string
  type: 'trash' | 'bet_proposal' | 'bet_accept' | 'bet_result' | 'points'
  points?: number
  isOwn: boolean
  betDetails?: { amount: number; pick: string }
  takeBetId?: string
}

export type LeaderboardEntry = {
  rank: number
  userId: string
  name: string
  points: number
  wins: number
  losses: number
  streak?: number
  isKing?: boolean
}

export const LIVE_GAMES: Game[] = [
  { id: 'g1', title: 'Bears @ Eagles', sport: 'NFL', date: 'Today', time: '1:00 PM', isLive: true, score: '14-10', watchInfo: 'Fox', teamColors: { primary: '#0b162a', secondary: '#c83803' } },
  { id: 'g2', title: 'Clippers @ Knicks', sport: 'NBA', date: 'Today', time: '7:30 PM', isLive: true, score: '98-95', watchInfo: 'ESPN', teamColors: { primary: '#c8102e', secondary: '#1d428a' } },
  { id: 'g3', title: 'Broncos @ Seahawks', sport: 'NFL', date: 'Today', time: '4:25 PM', isLive: true, score: '7-7', watchInfo: 'CBS', teamColors: { primary: '#fb4f14', secondary: '#002244' } },
]

export const GROUPCHATS: GroupChat[] = [
  { id: 'c1', name: 'BYU Bruthas', description: 'BYU Football + BYU Basketball', gameIds: ['g1', 'g4'], imagePlaceholder: '🏈' },
  { id: 'c2', name: 'Da Bears', description: 'Bears predictions for Bears fans', gameIds: ['g1'], imagePlaceholder: '🐻' },
]

export const FOLLOWED_EVENTS: Game[] = [
  { id: 'e1', title: 'BYU v Utah', sport: 'Football', date: '9/22/26', isLive: false },
  { id: 'e2', title: 'Bears v Packers', sport: 'Football', date: '10/12/26', isLive: false },
  { id: 'e3', title: 'BYU v Baylor', sport: 'Football', date: '10/26/26', isLive: false },
  { id: 'e4', title: 'BYU v Kansas', sport: 'Football', date: '11/2/26', isLive: false },
  { id: 'e5', title: 'Bears v Bills', sport: 'Football', date: '11/9/26', isLive: false },
  { id: 'e6', title: 'Bears v Rams', sport: 'Football', date: '11/16/26', isLive: false },
  { id: 'e7', title: 'Bears v Texans', sport: 'Football', date: '11/23/26', isLive: false },
  { id: 'e8', title: 'BYU v Colorado', sport: 'Football', date: '11/30/26', isLive: false },
]

export const FRIEND_REQUESTS: FriendRequest[] = [
  { id: 'fr1', name: 'Andy', preview: 'Andy is crushing it in 3 chats', avatar: '👤' },
  { id: 'fr2', name: 'Joe', preview: 'Joe is king in 1 chat', avatar: '👤' },
]

export const CHAT_MESSAGES_BYU_UTAH: ChatMessage[] = [
  { id: 'm1', userId: 'u2', userName: 'Andy', hasBet: true, text: 'I bet 20 points that Utah wins it by 10 or more', type: 'bet_proposal', isOwn: false, betDetails: { amount: 20, pick: 'Utah by 10+' }, takeBetId: 'b1' },
  { id: 'm2', userId: 'me', userName: 'You', hasBet: false, text: 'You\'re going down', type: 'trash', isOwn: true },
  { id: 'm3', userId: 'u2', userName: 'Andy', hasBet: false, text: 'You took Andy\'s Bet', type: 'bet_accept', isOwn: true },
  { id: 'm4', userId: 'u2', userName: 'Andy', hasBet: false, text: 'Just wait till next year', type: 'trash', isOwn: false },
  { id: 'm5', userId: 'u2', userName: 'Andy', hasBet: false, text: 'You won Andy\'s Bet', type: 'bet_result', points: 20, isOwn: true },
  { id: 'm6', userId: 'system', userName: 'Points', hasBet: false, text: 'You earned +20 pts this game. Running total: 120 pts', type: 'points', points: 20, isOwn: true },
]

export const CHAT_MESSAGES_BEARS: ChatMessage[] = [
  { id: 'm7', userId: 'u3', userName: 'Joe', hasBet: true, text: 'I bet 15 points the Bears cover -3', type: 'bet_proposal', isOwn: false, betDetails: { amount: 15, pick: 'Bears -3' }, takeBetId: 'b2' },
  { id: 'm8', userId: 'me', userName: 'You', hasBet: false, text: 'Oh boy do I love winning', type: 'trash', isOwn: true },
  { id: 'm9', userId: 'u3', userName: 'Joe', hasBet: false, text: 'Joe took Joe\'s Bet', type: 'bet_accept', isOwn: false },
]

export const LEADERBOARD_DATA: LeaderboardEntry[] = [
  { rank: 1, userId: 'me', name: 'You', points: 340, wins: 12, losses: 5, streak: 3, isKing: true },
  { rank: 2, userId: 'u2', name: 'Andy', points: 280, wins: 10, losses: 7, streak: 1 },
  { rank: 3, userId: 'u3', name: 'Joe', points: 195, wins: 7, losses: 9 },
]

export const MY_BETS_HISTORY = [
  { id: 'bet1', game: 'BYU v Utah', pick: 'BYU wins', amount: 20, result: 'won', date: '9/22/26' },
  { id: 'bet2', game: 'Bears v Packers', pick: 'Bears -3', amount: 15, result: 'lost', date: '10/12/26' },
  { id: 'bet3', game: 'BYU v Baylor', pick: 'Over 52.5', amount: 10, result: 'pending', date: '10/26/26' },
]

export const CURRENT_USER = {
  pointsTotal: 340,
  pointsAvailable: 280,
  pointsLocked: 60,
  strikes: 2,
  maxStrikes: 3,
  chatsAsKing: 2,
  winStreak: 3,
}
