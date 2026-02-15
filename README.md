# ChatKings – UI Prototype

A mobile-first React prototype for **ChatKings**, a social sports betting web app where friends make friendly point-based wagers in group chats.

## Run the app

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Optimized for a narrow viewport (e.g. 375px) or use DevTools device mode.

## Build

```bash
npm run build
npm run preview   # serve production build
```

## Screens

| Screen | Route | Description |
|--------|--------|-------------|
| **Home** | `/` | Live games, My Groupchats, Followed Events with filters and quick bet |
| **Friends** | `/friends` | Add friend by code, accept/decline requests with preview text |
| **Menu** | `/menu` | King Status summary, My Bets, Leaderboard, How to Play, Create Chat, Friends, Tutorial |
| **Chat** | `/chat/:chatId` | Team-thematic chat with bets, trash talk, Take Bet, points earned, game/watch links |
| **Pro-dictions** | `/game/:gameId` | Game card, point balance, strike count, accordion categories, bet confirmation |
| **Group Chat Info** | `/chat/:chatId/info` | Members, leaderboard, point balances, invite, settings |
| **King Status** | `/king-status` | Total points, streak, chats as king, achievements |
| **My Bets** | `/my-bets` | Bet history (won/lost/pending) |
| **Leaderboard** | `/leaderboard` | Filtered rankings (Lifetime, week, game, group chat) |
| **How to Play** | `/how-to-play` | Points, strikes, fair play + link to tutorial |
| **Create Chat** | `/create-chat` | Name + description form |
| **Onboarding** | `/onboarding` | Multi-step tutorial (welcome, points/strikes, group chats, first bet) |
| **Bet confirmation** | (modal) | “Are you sure?” with details and Confirm / Go Back |

## Design

- **Stack:** React 18, React Router 6, Vite, TypeScript
- **Design system:** CSS variables in `src/index.css` (colors, typography, radius, tap targets 44px)
- **Font:** Outfit (Google Fonts)
- **Theming:** Team-thematic chat bubble colors; live green indicator with pulse; gold for points/success; strike warnings

## Testing the flows

1. **Home → Game → Bet**  
   Tap a live game or event card → Pro-dictions → open a category → pick an option → confirm in modal.

2. **Home → Chat**  
   Tap a groupchat card → see team-colored messages, Take Bet, points bar, info (ℹ️) → Group Chat Info.

3. **Menu**  
   Hamburger → King Status, My Bets, Leaderboard, How to Play, Create Chat, Friends, Tutorial.

4. **Friends**  
   Menu → Friends → enter code + Add Friend; accept or decline requests (with preview text).

All data is mock; no backend. The prototype is ready for usability testing and design review.
