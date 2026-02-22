# Threetris — Product Requirements Document

**Version:** 1.0  
**Date:** February 21, 2026  
**Author:** David + Nero  

---

## 1. Game Overview

### Elevator Pitch
Threetris is a puzzle game that fuses the spatial strategy of Tetris with the color-matching satisfaction of Bejeweled. Falling shapes made of colored jewels challenge players to think about both *where* pieces land and *which colors* connect. Match 3+ jewels of the same color to clear them, trigger cascades, and rack up combos.

### Target Audience
- Casual puzzle gamers (25-45 years old)
- Fans of Tetris, Bejeweled, Candy Crush, Puyo Puyo
- Mobile-first players who enjoy quick sessions (2-10 min)

### Platforms
- **Primary:** iOS (iPhone, iPad)
- **Secondary:** Android
- **Tech Stack:** React Native + Expo (single codebase)

---

## 2. Core Mechanics

### 2.1 Falling Pieces
- Shapes fall from the top of the playfield at a steady pace
- Player can:
  - **Move** left/right (swipe or tap sides)
  - **Rotate** clockwise/counter-clockwise (tap or swipe up)
  - **Soft drop** (swipe down) — accelerate descent
  - **Hard drop** (swipe down and hold) — instant placement
- Pieces lock after a short delay upon landing (lock delay: ~0.5s)

### 2.2 Jewel Colors
- **6 jewel colors** in base game:
  - 🔴 Red (Ruby)
  - 🟠 Orange (Topaz)
  - 🟡 Yellow (Citrine)
  - 🟢 Green (Emerald)
  - 🔵 Blue (Sapphire)
  - 🟣 Purple (Amethyst)
- Each cell of a piece is one random color
- Colors are distributed with weighted randomness to ensure matchability

### 2.3 Match-3 Elimination
- After a piece locks, the game scans for matches
- **Match conditions:**
  - 3+ jewels of the same color connected **horizontally**
  - 3+ jewels of the same color connected **vertically**
  - L-shapes, T-shapes, and larger clusters all count
- Matched jewels **shatter** with satisfying VFX
- Jewels above the cleared space **fall down** (gravity)

### 2.4 Cascades & Combos
- After gravity settles, the game re-scans for new matches
- Each successive match in a cascade increments the **combo counter**
- Combo multiplier: `1x → 2x → 3x → 4x → 5x (max)`
- Cascades continue until no more matches form

### 2.5 Scoring
| Action | Base Points |
|--------|-------------|
| Match 3 | 100 |
| Match 4 | 200 |
| Match 5 | 400 |
| Match 6+ | 600 + 100 per extra |
| Combo multiplier | × combo level |
| Full row clear | +500 bonus |
| Perfect clear (empty board) | +5000 bonus |

### 2.6 Game Over
- Game ends when a new piece cannot spawn (stack reaches top)
- Final score displayed with breakdown
- Option to share, retry, or return to menu

---

## 3. Piece Design

### Tetromino-Based Shapes
Using familiar Tetris shapes keeps learning curve low:

```
I-piece (4):  ████

O-piece (4):  ██
              ██

T-piece (4):  ███
               █

S-piece (4):   ██
              ██

Z-piece (4):  ██
               ██

L-piece (4):  █
              █
              ██

J-piece (4):   █
               █
              ██
```

### Color Assignment
- Each cell within a piece is assigned a **random color**
- This creates ~6^4 = 1,296 possible color combinations per shape
- The preview shows upcoming pieces (next 3) so players can plan

### Future Consideration
- **Special pieces:** Wild jewels, bomb jewels, rainbow jewels
- **Larger pieces:** Pentominoes for hard mode

---

## 4. Game Modes

### 4.1 Marathon (MVP)
- Endless mode — play until game over
- Speed increases every 10 lines cleared
- Leaderboard: local + Game Center/Google Play

### 4.2 Sprint (MVP)
- Clear 40 lines as fast as possible
- Timer counts up
- Leaderboard for best times

### 4.3 Timed (v1.1)
- Score as many points as possible in 2 minutes
- Great for quick sessions

### 4.4 Puzzle Mode (v1.2)
- Pre-set boards with specific goals
- "Clear all red jewels in 3 moves"
- 100+ hand-crafted puzzles

### 4.5 Zen Mode (v1.1)
- No speed increase, no game over
- Relaxing background, ambient music
- For stress-free play

---

## 5. Progression & Difficulty

### Level Scaling (Marathon)
| Level | Drop Speed | New Mechanic |
|-------|-----------|--------------|
| 1-5 | Slow (1.5s per row) | Base game |
| 6-10 | Medium (1.0s) | — |
| 11-15 | Fast (0.7s) | Garbage rows from bottom |
| 16-20 | Very Fast (0.5s) | — |
| 21+ | Expert (0.3s) | — |

### Unlockables
- **Themes:** Unlock new jewel skins and backgrounds
  - Classic, Neon, Ocean, Volcano, Galaxy
- **Music:** Unlock additional tracks
- Unlocks earned via:
  - Cumulative score milestones
  - Achievements (first 10-combo, first perfect clear, etc.)

### Achievements
- First Match
- Combo Master (10+ combo)
- Cascade King (5 cascades in one drop)
- Speed Demon (Sprint < 2:00)
- Centurion (Level 100 in Marathon)
- 50 more achievements planned

---

## 6. UI/UX Requirements

### 6.1 Screens
1. **Splash Screen** — Logo, loading
2. **Main Menu** — Play, Modes, Settings, Leaderboards, Shop
3. **Mode Select** — Marathon, Sprint, (locked modes grayed)
4. **Gameplay** — Playfield, score, level, next pieces, pause button
5. **Pause Menu** — Resume, Restart, Quit, Settings
6. **Game Over** — Score breakdown, high score, share, retry
7. **Settings** — Music/SFX volume, controls config, haptics toggle
8. **Leaderboards** — Tabs for each mode
9. **Shop** — Themes, remove ads (future)

### 6.2 Playfield Layout
```
┌─────────────────────────────┐
│  SCORE: 12,450   LVL: 7    │
├───────────────┬─────────────┤
│               │   NEXT:     │
│               │   [piece]   │
│   10 × 20     │   [piece]   │
│   PLAYFIELD   │   [piece]   │
│               │             │
│               │   HOLD:     │
│               │   [piece]   │
│               ├─────────────┤
│               │  ⏸️ PAUSE   │
└───────────────┴─────────────┘
```

- Playfield: **10 columns × 20 rows** (Tetris standard)
- Jewels: 32×32px base, scaled for screen
- Responsive: adapts to iPhone SE through iPad Pro

### 6.3 Controls
| Action | Touch Input |
|--------|-------------|
| Move left | Tap left / swipe left |
| Move right | Tap right / swipe right |
| Rotate CW | Tap piece / tap right side |
| Rotate CCW | Two-finger tap |
| Soft drop | Swipe down |
| Hard drop | Swipe down + hold |
| Hold piece | Swipe up |
| Pause | Tap pause button |

- **Haptic feedback** on:
  - Piece rotation
  - Piece lock
  - Match clear (stronger for bigger matches)
  - Combo hits

### 6.4 Visual Feedback
- Jewels glow when part of a potential match
- Matched jewels shatter with particle effects
- Screen shake on large clears (toggle-able)
- Ghost piece shows landing position

---

## 7. Audio

### Music
- **Menu:** Upbeat, catchy loop (think Tetris vibes but fresh)
- **Gameplay:** 3-4 tracks, electronic/chill, ~3 min loops
- **Zen Mode:** Ambient, no percussion

### Sound Effects
- Piece move (soft click)
- Piece rotate (whoosh)
- Piece lock (thunk)
- Match clear (chime, pitch increases with combo)
- Cascade (rising sparkle)
- Level up (fanfare)
- Game over (descending tone)

### Source
- Royalty-free or commissioned
- Budget: $0-100 for MVP (freesound.org, paid packs)

---

## 8. Monetization

### MVP: Free with Ads
- Banner ad at bottom of menu screens (not during gameplay)
- Interstitial ad every 3 games (skippable after 5s)
- Rewarded video: "Watch ad to continue" (1 per game)

### IAP (v1.1)
- **Remove Ads:** $2.99 one-time
- **Theme Packs:** $0.99 each
- **Starter Bundle:** $4.99 (remove ads + 3 themes)

### No Pay-to-Win
- No gameplay advantages for purchase
- All unlockables achievable through play

---

## 9. Technical Requirements

### Framework
- **React Native 0.73+** with **Expo SDK 50+**
- **Expo Go** for development testing
- **EAS Build** for production builds

### Key Libraries
- `react-native-game-engine` or custom game loop
- `expo-av` for audio
- `expo-haptics` for haptic feedback
- `react-native-reanimated` for smooth animations
- `@react-native-async-storage/async-storage` for local data
- `expo-apple-authentication` + Google Sign-In for leaderboards

### Performance Targets
- **60 FPS** gameplay on iPhone 11+ and equivalent Android
- **< 50MB** app size
- **< 100ms** input latency
- Battery efficient (< 10% per hour of play)

### Offline Support
- Full gameplay works offline
- Leaderboards sync when online

---

## 10. MVP Scope (v1.0)

### In Scope ✅
- Marathon mode (endless)
- Sprint mode (40 lines)
- 6 jewel colors
- 7 tetromino shapes
- Match-3 mechanics with cascades
- Combo scoring system
- Local high scores
- Game Center / Google Play leaderboards
- Basic theme (1 jewel set, 1 background)
- Music (1 track) + all SFX
- Banner + interstitial ads
- Settings (volume, haptics)

### Out of Scope (Future) 🔮
- Timed mode
- Zen mode
- Puzzle mode
- Additional themes
- IAP / Remove Ads
- Multiplayer
- Daily challenges
- Special jewels (bombs, wilds)

---

## 11. Success Metrics

### Launch Goals (First 30 Days)
- 1,000+ downloads
- 4.0+ App Store rating
- 5-minute average session length
- 20% day-1 retention

### 6-Month Goals
- 10,000+ downloads
- 30% day-7 retention
- $500+ monthly ad revenue
- Featured in "New Games We Love" (stretch)

### Quality Bar
- No crashes in 100 consecutive games
- All animations smooth at 60 FPS
- Intuitive enough that no tutorial needed (learn by playing)
- "One more game" feeling

---

## 12. Timeline

| Phase | Duration | Deliverable |
|-------|----------|-------------|
| PRD & Design | 1 day | This doc + wireframes |
| Core Engine | 3-5 days | Falling pieces, grid, input |
| Match Logic | 2-3 days | Match detection, cascades |
| Polish & UI | 2-3 days | Menus, scoring, feedback |
| Audio | 1 day | Music, SFX integration |
| Testing | 2-3 days | QA, bug fixes, balance |
| Launch Prep | 1-2 days | Store assets, submission |
| **Total** | **~2 weeks** | **v1.0 on App Store** |

---

## 13. Open Questions

1. **Hold mechanic** — Allow swapping current piece with held piece (like modern Tetris)? *Recommendation: Yes, include it.*

2. **Wall kicks** — Allow rotation even when against walls? *Recommendation: Yes, use SRS (Super Rotation System).*

3. **Lock delay reset** — Reset lock timer on movement? *Recommendation: Yes, up to 15 resets max.*

4. **Difficulty** — Is 6 colors too easy? Too hard? *Recommendation: Playtest and tune.*

---

## Appendix: Competitive Analysis

| Game | Strengths | Weaknesses | Threetris Opportunity |
|------|-----------|------------|----------------------|
| Tetris | Iconic, deep | No color matching | Add match-3 layer |
| Bejeweled | Satisfying matches | No spatial puzzles | Add falling shapes |
| Candy Crush | Addictive, polished | Pay-to-win, predatory | Fair monetization |
| Puyo Puyo | Combos, cascades | Complex for casuals | Simpler matching rules |

---

*This PRD is a living document. Update as design evolves.*
