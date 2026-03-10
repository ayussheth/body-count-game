# Body Count — The Onchain Guessing Game

## Concept
A "Higher or Lower" style game where players guess Twitter/X follower counts of crypto/web3 personalities. Built on Base chain for onchain high scores.

## Core Gameplay
1. Two Twitter profiles shown side by side
2. Left profile shows their follower count (the "body count")
3. Right profile: player guesses if their follower count is HIGHER or LOWER
4. Correct guess → score +1, right profile slides to left, new card appears
5. Wrong guess → game over, show final score
6. Smooth sliding animation between rounds

## UI/UX
- Split screen layout (vertical split on desktop, stacked on mobile)
- Each card shows:
  - Profile picture
  - Display name
  - @handle
  - Follower count (shown on left, revealed after guess on right)
- "HIGHER" and "LOWER" buttons on the right card
- VS divider in the middle with glow effect
- Score counter at top
- Game over screen with score + "Play Again" + "Submit Score Onchain" button
- Dark theme — black/deep blue background, Base blue (#0052FF) accents, neon glow
- Mobile-first responsive design
- Smooth Framer Motion animations (slide-up transitions)

## Tech Stack
- Next.js 14+ with App Router
- TypeScript
- Tailwind CSS
- Framer Motion for animations
- wagmi + viem for Base chain wallet connection
- RainbowKit or similar for wallet UI
- Solidity smart contract for high scores (deployed on Base Sepolia first)

## Data
- Pre-populated JSON file with 80-100 Twitter/X profiles
- Each entry: { handle, displayName, profileImageUrl, followerCount }
- Focus on crypto/web3 personalities: Vitalik, CZ, Balaji, Punk6529, Cobie, jessepollak, Brian Armstrong, Hayden Adams, Stani Kulechov, Andre Cronje, etc.
- Include some mainstream tech: Elon, Jack Dorsey, Sam Altman, Jensen Huang
- Include some Indian crypto/web3: Sandeep Nailwal, Nischal Shetty, Ashish Singhal
- Hardcoded data with reasonably recent follower counts

## Onchain (Base)
- Simple Solidity contract: `BodyCountScores`
  - `submitScore(uint256 score)` — stores msg.sender's score if it's their personal best
  - `getLeaderboard(uint256 count)` — returns top N scores with addresses
  - `getScore(address player)` — returns a player's best score
  - Emits events on new high scores
- Deploy on Base Sepolia for testing, Base mainnet for prod
- Wallet connect flow: connect wallet → play → submit score onchain after game over
- Leaderboard page showing top scores from contract
- Playing WITHOUT wallet is fine — onchain submission is optional

## Game Logic
- Randomly select profiles, no repeats in same session
- Shuffle order each game
- If follower counts are equal, either answer is correct
- Track high score in localStorage (offline) + onchain (if wallet connected)

## Pages
- `/` — Main game page
- `/leaderboard` — Onchain leaderboard from smart contract

## Deploy
- Vercel-ready
- Contract on Base Sepolia

## Style Inspiration
- Higher Lower Game's clean split-screen
- Base ecosystem blue (#0052FF)
- Glassmorphism cards
- Subtle particle/glow effects
