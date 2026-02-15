ChatKings Mobile App UI Build Prompt
Project Overview
Build a complete UI frontend for a mobile sports betting social web app called "ChatKings" that allows friends to make friendly point-based wagers on sports games through group chats. The app combines live game tracking, social messaging, and competitive betting in a polished, engaging interface.
Target Platform
* Primary: React
* Mobile-first design
* Optimized for iOS and Android
Design Principles
* Polished & Consistent: Use a cohesive color scheme and typography across all screens
* Team-Thematic: Chat colors should adapt based on the teams playing in the game
* Competitive & Fun: The UI should feel exciting and celebratory, not sterile or boring
* Social-First: Emphasize personality, trash talk, and bragging rights
* Clear & Intuitive: Avoid jargon without explanation, provide visual feedback
Screen Structure (6 Main Screens + Additional)
1. HOME/LANDING PAGE
Layout Components:
Header (All Pages)
* Logo on left
* Hamburger menu icon on right
* The home icon should take users back to the home page from any screen
Live Games Section
* Gray background banner (Rectangle 1)
* "Live Games" heading with live indicator (green dot/ellipse)
* Horizontal scrollable list of live games:
   * "Bears @ Eagles"
   * "Clippers @ Knicks"
   * "Broncos @ Seahawks"
* CRITICAL: It should be very clear when games are happening, with links and information on how to watch the games
* Keep live events/scores prominent at the top
My Groupchats Section
* Section title "My Groupchats" on rounded tab
* Grid of groupchat cards (2 per row):
   * Card structure: Image area + Info area
   * Example 1: "BYU Bruthas" - "BYU Football + BYU Basketball"
   * Example 2: "Da Bears" - "Bears predictions for Bears fans"
* Keep group chats at the top of the main content
Followed Events Section
* Section title "Followed Events"
* Scrollable grid of event cards (2 per row):
   * Card structure: Image placeholder + Game info
   * Example: "BYU V Utah" - "Football - 9/22/26"
   * Example: "Bears V Packers" - "Football - 10/12/26"
   * Additional events: BYU V Baylor, BYU V Kansas, Bears V Bills, Bears V Rams, Bears V Texans, BYU V Colorado
* When there are 8+ games on a Saturday, add quick filters:
   * "Live Now"
   * "Today's Games"
   * Time-based organization
* Add shortcut to bet directly from game cards without navigating away
User Feedback to Address:
* REAL USER: "LOVE the live events/scores! Keep the group chats at the top, games at the bottom."
* REAL USER: "I would use this app to create a group with my family, full of trash talk. It sounds fun to have friendly wagers."
* AI Feedback: "When there are 8+ games happening on a Saturday, this is going to get overwhelming fast. I'd want quick filters like 'Live Now' or 'Today's Games'"
* AI Feedback: "Show me a shortcut to bet directly from this screen"
2. FRIENDS PAGE
Layout Components:
Page Title
* "Add Code" heading centered near top
Add Friend Section
* Input field for entering friend codes
* Large prominent "Add Friend" button at bottom
Friend Requests Section
* Section heading: "Friend Requests"
* List of pending friend requests with:
   * Profile picture/avatar
   * Friend name
   * Current point rankings or stats preview (e.g., "Andy is crushing it in 3 chats")
   * "Accept" button on right
   * NEW: "Decline" button alongside Accept
User Feedback to Address:
* REAL USER: "I think the friends page is really helpful, but i'd love to see an option to decline friends as well"
* AI Feedback: "Show me their profile pics, their current point rankings, maybe even a little preview like 'Andy is crushing it in 3 chats.' Make me WANT to add them because I can see they're active."
3. MENU (Hamburger Menu)
Menu Items:
1. King Status
   * Visual indicator of achievement/ranking
   * Redesign needed: Show total points, win streak, number of chats where user is "king"
   * Should make user feel like a champion with stats and bragging rights
2. My Activity (Rename to "My Bets")
   * List of user's betting history
3. Leaderboard (NEW - HIGH PRIORITY)
   * Different filtered views:
      * Lifetime leaderboard
      * Per-game leaderboard
      * Per-groupchat leaderboard
      * Weekly/monthly views
   * Show where user ranks against friends
   * Celebratory design with rankings, points, win/loss records
4. Rules & Fair Play (Rename to "How to Play")
   * Clear explanation of betting mechanics
   * Point system explanation
   * Strike system explanation
   * Fair play guidelines
5. NEW: Option to "Create a Chat" directly from menu
User Feedback to Address:
* REAL USER: "Rules is the most important next add to the menu, then also adding an option to create a chat here"
* REAL USER: "There should be a leaderboard to show where you are against your friends with different filtered views (lifetime, game, etc.)"
* REAL USER: "Doesn't really know what would be behind the 'King Status' button and couldn't guess, either."
* AI Feedback: "Where's the hype?! Show me my total points, my win streak, or how many chats I'm king of right at the top. This menu feels like a boring settings page when it should make me feel like a champion."
4. CHAT INTERFACE (2 variations shown: BYU vs Utah, Bears vs Packers)
Top Bar:
* "Current Game" label
* Live indicator (green ellipse)
* Game title: "BYU vs UTAH COLLEGE FOOTBALL" or "Bears vs Packers NFL Football"
* NEW: Button to view current game stats/score
* NEW: Link to watch the game
Chat Messages:
* Messages alternate left (others) vs right (user)
* Display username above message bubble
* Star icon next to usernames who made bets
* Rounded message bubbles with team-thematic background colors
Message Types:
1. Bet Proposals (e.g., "I bet 20 points that Utah wins it by 10 or more")
   * Special formatting/highlight
   * "Take Bet" button below
2. Bet Acceptance Notifications
   * "You took Andy's Bet"
   * "Joe took Andy's Bet"
3. Bet Result Notifications
   * "You won Andy's Bet"
   * Visual celebration (confetti, trophy icon)
4. Trash Talk Messages
   * "You're going down"
   * "Just wait till next year"
   * "Oh boy do I love winning"
5. Points Earned Display (NEW - CRITICAL)
   * Each chat should display points earned/lost from bets
   * Running point total visible in chat
Bottom Input:
* AI Chat Box for sending messages
* Icon button for additional options
* Send button
Floating Action Button:
* Icon button (positioned bottom right) for quick actions
User Feedback to Address:
* REAL USER: "Loves the feature of showing other people's bets, with an option to join in."
* REAL USER: "Chat colors should be team-thematic"
* REAL USER: "Chats should display points earned"
* AI Feedback: "Where's the trash talk? The celebrations when I win?"
* AI Feedback: "I'm worried about scrolling through tons of messages to find important info. Give me a way to filter message types or a summary view of current bets."
5. PRO-DICTIONS PAGE
Top Section:
* Large game info card showing:
   * Team matchup
   * Date/time
   * NEW: Live game stats or current score
   * NEW: Button/link to watch the game
   * NEW: Your current point balance (prominently displayed)
Current Game Button:
* "BYU V Houston" or similar (centered button in header)
Betting Categories (Accordion):
Each category expands to show betting options:
1. Winner
   * Helper text: "Pick who wins the game"
   * Team selection options
2. Score
   * Helper text: "Predict the point spread"
   * Point spread options
3. Over/Under
   * Helper text: "Will the total points be over or under?"
   * Over/Under options with specific numbers
4. Player Predictions (Premium)
   * Clearly indicate if this requires premium/payment
   * Player-specific stat predictions
Point Balance Section (NEW - CRITICAL):
* Large, prominent display of user's current point balance
* Available points to bet
* Points locked in pending bets
Strike Count Indicator (NEW - CRITICAL):
* Visual display of current strikes (e.g., ⚡⚡○ for 2 out of 3)
* Warning when on last strike: "⚠️ Last bet available today - use wisely!"
* Explanation of strike system on first use
Bet Confirmation (NEW - CRITICAL):
* After selecting a bet, show confirmation screen:
   * "Are you sure?" prompt
   * Display selected bet details
   * Show point amount to be wagered
   * "Confirm Bet" and "Cancel" buttons
* Prevent accidental taps from placing bets
User Feedback to Address:
* REAL USER: "You should be able to see team stats or how the game is going when you make a pro-diction"
* AI Feedback: "I don't see my strike count ANYWHERE. If I'm about to place my third losing bet and get locked out, I need a warning."
* AI Feedback: "No confirmation screen before placing bets means accidental taps could cost me. Need 'Are you sure?' prompts."
* AI Feedback: "Where do I see how many points I have to bet?"
* AI Feedback: "What's the difference between 'Score' and 'Winner'? Label things more clearly with helper text."
NEW SCREENS TO CREATE
6. GROUP CHAT INFO PAGE/TAB
* Accessible from chat interface
* Shows:
   * Group chat members
   * Leaderboard for this specific chat
   * Point balances for each member in this chat
   * Chat settings
   * Option to invite new members
7. ONBOARDING/TUTORIAL SCREENS
* Welcome screen explaining the concept
* Strike system explanation with visuals
* Point system tutorial
* How to create/join group chats
* First bet walkthrough
8. BET CONFIRMATION SCREEN
* Full-screen modal or overlay
* Shows all bet details before confirming
* "Confirm" and "Go Back" options
Global Design Requirements
Color Scheme
* Primary colors: Define a cohesive brand palette
* Team-thematic colors: Dynamically adapt chat backgrounds and accents based on teams playing
* Accent colors:
   * Live indicator: Green
   * Success/wins: Celebratory color (gold, green)
   * Warnings: Orange/yellow
   * Errors/strikes: Red
* Neutral colors: Grays for backgrounds, text hierarchy
Typography
* Headings: Bold, confident font that feels competitive
* Body text: Readable, clear sans-serif
* Labels: Slightly smaller but still legible
* Emphasis: Use for points, scores, and important stats
Component Consistency
* Buttons: Consistent corner radius, padding, states (default, hover, pressed, disabled)
* Cards: Uniform shadow, spacing, corner radius
* Input fields: Consistent styling across all forms
* Icons: Use a single icon library, consistent sizing
Interaction States
* Loading states: Show skeletons or spinners when loading data
* Empty states: Friendly messages when no data (e.g., "No games today", "No friends yet")
* Error states: Clear error messages with recovery actions
* Success states: Celebratory feedback for wins, successful bets
Animations & Micro-interactions
* Bet placement: Satisfying confirmation animation
* Win celebration: Confetti, trophy, or other celebratory animation
* Live indicator: Pulsing animation on green dot
* Page transitions: Smooth, natural transitions between screens
* Pull to refresh: On home screen and chat interfaces
Critical User Experience Requirements
Learnability
* Clear onboarding explaining core concepts
* Helper text for betting categories (Winner, Score, Over/Under)
* Tooltips on first use for complex features
* Visual explanations of strike system and point system
* Rename confusing labels:
   * "My Activity" → "My Bets"
   * "Rules & Fair Play" → "How to Play"
Efficiency
* Direct betting from home screen game cards
* Filters for game lists (Live Now, Today's Games)
* Message filtering in chats (show only bets, show only messages)
* Quick access to leaderboards from menu
Memorability
* Persistent visual reminders of how systems work
* Strike count always visible when placing bets
* Point balance prominently displayed
* Helper text that persists (not just on first use)
Error Prevention
* Bet confirmation screens ("Are you sure?")
* Strike warnings before final bet
* Undo options for friend requests
* Clear feedback when actions succeed or fail
* Validation on add codes with helpful error messages
Satisfaction & Fun
* Celebration animations for wins
* Leaderboard rankings and bragging rights
* Trash talk encouraged through UI (emoji support, GIF support)
* Personality throughout (not sterile or functional)
* Make users feel like champions with stats and achievements
Specific Implementation Notes
Navigation Flow
Home Screen ├── Tap groupchat card → Chat Interface ├── Tap game card → Pro-dictions Page (or quick bet modal) ├── Tap live game → Chat Interface (if in that chat) or Pro-dictions └── Tap menu icon → Menu Drawer     ├── King Status → King Status Screen     ├── My Bets → Betting History     ├── Leaderboard → Leaderboard Screen     ├── How to Play → Rules/Tutorial     └── Create Chat → New Chat Creation Flow  Friends Page ├── Enter add code → Send friend request (with validation) ├── Accept friend → Add to friends list (with confirmation) └── Decline friend → Remove from pending (with undo option)  Chat Interface   ├── View game stats button → Game Stats Overlay ├── Message input → Send message ├── Bet proposal → Bet Details → Confirmation Screen → Place Bet ├── Info icon → Group Chat Info Page └── Back → Home Screen  Pro-dictions Page ├── Select bet category → Expand accordion ├── Select bet option → Bet Confirmation Screen │   ├── Confirm → Place bet (check strikes) → Success feedback │   └── Cancel → Return to Pro-dictions └── Game stats → Game Stats Overlay
Data to Display
Point System:
* Total points (lifetime)
* Available points (for betting)
* Locked points (in pending bets)
* Points won/lost per bet
Strike System:
* Current strikes (visual: ⚡⚡○)
* Warning at 2 strikes
* Lockout explanation when 3 strikes reached
* Strike reset timing (daily? weekly?)
Game Information:
* Live scores (updating in real-time)
* Game time/date
* How to watch (TV channel, streaming link)
* Current game stats (when available)
* Team logos and colors
Leaderboard Data:
* Rankings (1st, 2nd, 3rd, etc.)
* Username
* Total points
* Win/loss record
* Win streak
* Chats where user is "king"
Friend Information:
* Profile picture
* Username
* Current activity ("crushing it in 3 chats")
* Total points
* Accept/Decline options
Accessibility Requirements
* Sufficient color contrast (WCAG AA minimum)
* Text sizes readable at standard zoom
* Interactive elements large enough to tap (44x44pt minimum)
* Clear focus states for keyboard navigation
* Alternative text for icons and images
* Support for screen readers
Technical Considerations
* Responsive design for different phone sizes
* Optimized image loading (lazy load game cards)
* Real-time updates for live scores and chat messages
* Offline support for viewing past bets and chats
* Push notifications for game starts, bet results, friend requests
* Smooth scrolling for long lists (games, messages)
Summary of Priority Features
Must-Have (MVP):
1. ✅ Home screen with live games and groupchats
2. ✅ Chat interface with embedded bets
3. ✅ Pro-dictions betting interface
4. ✅ Point balance display (Pro-dictions, Leaderboard, Group Chat Info)
5. ✅ Strike count indicators with warnings
6. ✅ Bet confirmation screens
7. ✅ Friends page with accept/decline
8. ✅ Leaderboard system with filters
9. ✅ Menu with King Status, My Bets, How to Play, Create Chat
10. ✅ Team-thematic colors in chats
Should-Have (Post-MVP):
* Onboarding/tutorial flow
* Game stats overlay
* Links to watch games
* Message filtering in chats
* Quick bet from home screen
* Undo options for actions
* Win celebration animations
* Profile customization
* Push notifications
Nice-to-Have (Future):
* GIF/emoji reactions in chat
* Voice messages
* Video highlights from games
* Advanced stats and analytics
* Premium features
* Social sharing of wins
* Tournament mode
Design Deliverables Expected
Please create a complete, polished UI implementation including:
1. All 6+ screens fully designed and functional
2. Consistent design system (colors, typography, components)
3. Interactive prototypes showing navigation flows
4. All feedback requirements addressed from real users and AI personas
5. Responsive layouts that work on various mobile screen sizes
6. Accessible components meeting WCAG standards
7. Delightful micro-interactions that make the app fun to use
The final product should feel like a professional, production-ready app that sports fans would love to use with their friends - combining the competitive thrill of betting with the social fun of trash talk and celebration.