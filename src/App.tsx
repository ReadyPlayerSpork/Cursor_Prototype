import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { FriendsPage } from './pages/FriendsPage'
import { MenuPage } from './pages/MenuPage'
import { ChatPage } from './pages/ChatPage'
import { ProDictionsPage } from './pages/ProDictionsPage'
import { GroupChatInfoPage } from './pages/GroupChatInfoPage'
import { KingStatusPage } from './pages/KingStatusPage'
import { MyBetsPage } from './pages/MyBetsPage'
import { LeaderboardPage } from './pages/LeaderboardPage'
import { HowToPlayPage } from './pages/HowToPlayPage'
import { CreateChatPage } from './pages/CreateChatPage'
import { OnboardingPage } from './pages/OnboardingPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="friends" element={<FriendsPage />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="chat/:chatId" element={<ChatPage />} />
        <Route path="chat/:chatId/info" element={<GroupChatInfoPage />} />
        <Route path="game/:gameId" element={<ProDictionsPage />} />
        <Route path="king-status" element={<KingStatusPage />} />
        <Route path="my-bets" element={<MyBetsPage />} />
        <Route path="leaderboard" element={<LeaderboardPage />} />
        <Route path="how-to-play" element={<HowToPlayPage />} />
        <Route path="create-chat" element={<CreateChatPage />} />
        <Route path="onboarding" element={<OnboardingPage />} />
      </Route>
    </Routes>
  )
}
