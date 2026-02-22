# Threetris — Game Design Document

**Version:** 1.0  
**Date:** February 21, 2026  

---

## 1. Visual Design

### Art Direction
**Style:** Modern minimalist with vibrant jewel colors  
**Mood:** Clean, satisfying, premium casual  
**Inspiration:** Monument Valley clarity + Tetris Effect colors + Bejeweled sparkle

### Color Palette

#### Jewels
| Color | Hex | Name |
|-------|-----|------|
| 🔴 Red | `#E53935` | Ruby |
| 🟠 Orange | `#FB8C00` | Topaz |
| 🟡 Yellow | `#FDD835` | Citrine |
| 🟢 Green | `#43A047` | Emerald |
| 🔵 Blue | `#1E88E5` | Sapphire |
| 🟣 Purple | `#8E24AA` | Amethyst |

#### UI Colors
| Element | Hex | Usage |
|---------|-----|-------|
| Background | `#1A1A2E` | Dark navy, playfield bg |
| Surface | `#16213E` | Panels, cards |
| Primary | `#E94560` | Buttons, accents |
| Text | `#EAEAEA` | Primary text |
| Text Dim | `#8B8B9A` | Secondary text |

### Jewel Design
```
┌──────────┐
│ ╭──────╮ │  - Rounded square
│ │  ✦   │ │  - Inner highlight (top-left)
│ │      │ │  - Subtle gradient
│ ╰──────╯ │  - 2px dark border
└──────────┘
```
- Size: 32×32 base, scales with screen
- Slight 3D bevel effect
- Glow aura when matched

---

## 2. Screen Wireframes

### 2.1 Main Menu
```
┌─────────────────────────────────┐
│                                 │
│         ◆ THREETRIS ◆          │
│                                 │
│      ┌─────────────────┐       │
│      │     ▶ PLAY      │       │
│      └─────────────────┘       │
│                                 │
│      ┌─────────────────┐       │
│      │    MARATHON     │       │
│      └─────────────────┘       │
│                                 │
│      ┌─────────────────┐       │
│      │     SPRINT      │       │
│      └─────────────────┘       │
│                                 │
│     ⚙️          🏆          🛒   │
│   Settings  Leaderboard  Shop  │
│                                 │
│  ─────────────────────────────  │
│          [ AD BANNER ]          │
└─────────────────────────────────┘
```

### 2.2 Gameplay Screen
```
┌─────────────────────────────────────┐
│  SCORE          LEVEL      ⏸️       │
│  12,450           7                 │
├─────────────────────┬───────────────┤
│                     │    NEXT       │
│  ┌─┬─┬─┬─┬─┬─┬─┬─┬─┬─┐  │  ┌─────┐    │
│  ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤  │  │ 🟡🟢 │    │
│  ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤  │  │ 🔴🔵 │    │
│  ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤  │  └─────┘    │
│  ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤  │  ┌─────┐    │
│  ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤  │  │ 🟣🟠 │    │
│  ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤  │  │ 🟣🔴 │    │
│  ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤  │  └─────┘    │
│  ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤  │             │
│  ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤  │    HOLD     │
│  ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤  │  ┌─────┐    │
│  ├─┼─┼─┼─🔴┼─🔴┼─┼─┼─┤  │  │ 🟡🟡 │    │
│  ├─┼─🟢┼🔴┼─🔴┼─🟡┼─🟢┼─┤  │  │ 🔵🟡 │    │
│  ├─🟢┼🟢┼🟢┼🔵┼🔵┼🟡┼🟡┼🔴┼🔴┤  │  └─────┘    │
│  └─┴─┴─┴─┴─┴─┴─┴─┴─┴─┘  │             │
├─────────────────────┴───────────────┤
│              COMBO: x3              │
│           ████████████░░            │
└─────────────────────────────────────┘
```

### 2.3 Game Over Screen
```
┌─────────────────────────────────┐
│                                 │
│           GAME OVER             │
│                                 │
│        ┌─────────────┐          │
│        │   24,680    │          │
│        │    SCORE    │          │
│        └─────────────┘          │
│                                 │
│    NEW HIGH SCORE! 🎉           │
│                                 │
│   Level: 12    Lines: 47        │
│   Best Combo: x6                │
│   Max Cascade: 4                │
│                                 │
│      ┌─────────────────┐        │
│      │    ↻ RETRY      │        │
│      └─────────────────┘        │
│      ┌─────────────────┐        │
│      │    🏠 MENU      │        │
│      └─────────────────┘        │
│      ┌─────────────────┐        │
│      │    📤 SHARE     │        │
│      └─────────────────┘        │
│                                 │
└─────────────────────────────────┘
```

### 2.4 Pause Menu
```
┌─────────────────────────────────┐
│                                 │
│            PAUSED               │
│                                 │
│      ┌─────────────────┐        │
│      │    ▶ RESUME     │        │
│      └─────────────────┘        │
│      ┌─────────────────┐        │
│      │    ↻ RESTART    │        │
│      └─────────────────┘        │
│      ┌─────────────────┐        │
│      │    ⚙️ SETTINGS   │        │
│      └─────────────────┘        │
│      ┌─────────────────┐        │
│      │    🚪 QUIT      │        │
│      └─────────────────┘        │
│                                 │
└─────────────────────────────────┘
```

---

## 3. Game Feel

### 3.1 Piece Movement
- **Move:** Instant snap to adjacent column (no slide animation)
- **Rotate:** 100ms rotation animation with ease-out
- **Soft Drop:** 3× normal speed
- **Hard Drop:** Instant + subtle screen shake
- **Lock:** 50ms settle animation + particle dust

### 3.2 Match Animations
```
Timeline (match of 4):
0ms    - Jewels identified, glow pulse begins
150ms  - Jewels flash white
300ms  - Shatter particles explode outward
400ms  - Gravity begins (jewels above fall)
500ms  - Jewels settle with slight bounce
600ms  - Re-scan for cascades
```

### 3.3 Combo Feedback
| Combo | Visual | Audio | Haptic |
|-------|--------|-------|--------|
| ×1 | Normal clear | Chime C4 | Light tap |
| ×2 | +30% glow | Chime E4 | Medium tap |
| ×3 | +60% glow, particles | Chime G4 | Strong tap |
| ×4 | Screen edge glow | Chime B4 | Double tap |
| ×5+ | Full screen flash | Chime chord | Heavy + vibrate |

### 3.4 Ghost Piece
- Shows where current piece will land
- 30% opacity version of current piece
- Updates in real-time as piece moves

### 3.5 Near-Death Warning
When stack is 3 rows from top:
- Playfield border pulses red
- Subtle heartbeat SFX
- Gentle vibration every 2 seconds

---

## 4. Piece Rotation System

Using **Super Rotation System (SRS)** for familiar feel:

### Wall Kicks
When rotation would cause collision, try these offsets:
```
Test 1: (0, 0)   - No offset (normal rotation)
Test 2: (-1, 0)  - Left 1
Test 3: (+1, 0)  - Right 1
Test 4: (0, -1)  - Down 1
Test 5: (-1, -1) - Left 1, Down 1
```

### Rotation States
Each piece has 4 rotation states (0°, 90°, 180°, 270°)

---

## 5. Difficulty Balancing

### Color Distribution
To ensure matches are possible but not guaranteed:
```javascript
// Weighted random - favor colors already on board
function getJewelColor(board) {
  const existing = countColorsOnBoard(board);
  const weights = colors.map(c => 1 + existing[c] * 0.3);
  return weightedRandom(colors, weights);
}
```

### Guaranteed Matchability
- Every 5 pieces, ensure at least one piece has ≥2 same-color jewels
- Track "drought" — if 10 pieces without a match, next piece is easy

### Speed Curve
```
Level 1-5:   gravity = 1.5s per cell
Level 6-10:  gravity = 1.0s per cell  
Level 11-15: gravity = 0.7s per cell
Level 16-20: gravity = 0.5s per cell
Level 21-30: gravity = 0.35s per cell
Level 31+:   gravity = 0.25s per cell (cap)
```

---

## 6. Scoring Deep Dive

### Base Points
```javascript
function calculateMatchScore(matchSize, comboLevel) {
  const base = {
    3: 100,
    4: 200,
    5: 400,
  };
  const points = base[matchSize] || (400 + (matchSize - 5) * 100);
  return points * comboLevel;
}
```

### Cascade Bonus
Each cascade adds 50 points × cascade depth
```
Drop → Match (100) → Cascade1 (+50) → Cascade2 (+100) → Cascade3 (+150)
```

### Line Clear Bonus
When a full row is cleared (10 jewels):
- +500 per row
- Stacks with match points

### Perfect Clear
If board is completely empty after a clear:
- +5,000 bonus
- Special animation + fanfare

---

## 7. Progression System

### XP & Levels (Meta)
Separate from in-game levels:
```
XP earned = score / 100
Level up every 1000 XP
Max meta level: 100
```

### Unlock Schedule
| Meta Level | Unlock |
|------------|--------|
| 1 | Game unlocked |
| 5 | Sprint mode |
| 10 | Neon theme |
| 15 | Track 2 |
| 20 | Ocean theme |
| 30 | Track 3 |
| 40 | Volcano theme |
| 50 | Track 4 |
| 75 | Galaxy theme |
| 100 | Golden jewels skin |

### Achievements (Sample)
- **First Steps:** Complete your first game
- **Triple Threat:** Get a 3× combo
- **Chain Reaction:** Trigger 5 cascades in one drop
- **Centurion:** Reach level 100 in Marathon
- **Speed Demon:** Complete Sprint in under 2:00
- **Perfectionist:** Achieve a Perfect Clear
- **Jewel Master:** Clear 10,000 total jewels

---

## 8. Audio Design

### Music Specs
| Track | BPM | Mood | Duration |
|-------|-----|------|----------|
| Menu | 100 | Upbeat, inviting | 1:30 loop |
| Gameplay 1 | 120 | Energetic, electronic | 3:00 loop |
| Gameplay 2 | 110 | Chill, synth | 3:00 loop |
| Gameplay 3 | 130 | Intense, driving | 3:00 loop |
| Game Over | 80 | Melancholic, hopeful | 0:30 |

### SFX List
| Event | Style | Priority |
|-------|-------|----------|
| menu_tap | UI click | High |
| piece_move | Soft whoosh | Medium |
| piece_rotate | Quick swoosh | Medium |
| piece_lock | Solid thunk | High |
| match_3 | Sparkle chime | High |
| match_4 | Brighter chime | High |
| match_5plus | Triumphant chord | High |
| cascade | Rising shimmer | High |
| combo_up | Pitch rise | Medium |
| level_up | Fanfare | High |
| game_over | Descending tone | High |
| countdown | Tick | High |
| perfect_clear | Epic swoosh | High |

---

## 9. Accessibility

### Visual
- High contrast mode (increases jewel borders)
- Colorblind mode (adds unique shapes to each jewel)
```
🔴 = Circle    🟠 = Diamond
🟡 = Star      🟢 = Square  
🔵 = Triangle  🟣 = Heart
```
- Large text option
- Reduced motion (disables particles)

### Audio
- Separate volume sliders for music/SFX
- Visual indicators for all audio cues

### Motor
- One-hand mode (all controls on one side)
- Adjustable touch sensitivity
- Extended lock delay option

---

## 10. Tutorial Flow

**First game only** — learn by doing:

1. **Piece drops** — "Swipe ← → to move"
2. **After move** — "Tap to rotate"
3. **After 3 pieces** — "Match 3 colors to clear!"
4. **After first match** — Celebration, "You got it!"
5. **After cascade** — "Combos multiply your score!"
6. **Rest is discovery**

No full tutorial screen — players learn in-game with minimal prompts.

---

## 11. Analytics Events

Track for balancing and improvement:
- `game_start` (mode, settings)
- `game_end` (score, level, duration, cause)
- `match_made` (size, combo, cascade_depth)
- `piece_placed` (type, position, colors)
- `ad_shown` / `ad_clicked`
- `iap_purchase` (item, price)
- `session_length`
- `retention_day_X`

---

*This document guides implementation. Update as we playtest and learn.*
