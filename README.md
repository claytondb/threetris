# Threetris 💎

A mobile puzzle game that combines the spatial strategy of Tetris with the color-matching satisfaction of Bejeweled.

![React Native](https://img.shields.io/badge/React_Native-0.73-blue)
![Expo](https://img.shields.io/badge/Expo-SDK_50-black)
![Platform](https://img.shields.io/badge/Platform-iOS%20%7C%20Android-green)

## 🎮 Gameplay

- **Falling Shapes**: Tetromino pieces fall from the top, each cell filled with a random colored jewel
- **Match 3+**: When 3 or more jewels of the same color connect horizontally or vertically, they're eliminated
- **Cascades**: Cleared jewels cause others to fall, potentially creating chain reactions
- **Combos**: Sequential matches multiply your score

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

### Installation

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## 🎯 Controls

| Action | Touch Input |
|--------|-------------|
| Move Left/Right | Swipe or tap sides |
| Rotate | Tap the piece |
| Hard Drop | Swipe down |
| Hold Piece | Swipe up |
| Pause | Tap pause button |

## 🎨 Features

- **Marathon Mode**: Endless gameplay with increasing speed
- **Sprint Mode**: Clear 40 lines as fast as possible
- **6 Jewel Colors**: Ruby, Topaz, Citrine, Emerald, Sapphire, Amethyst
- **Ghost Piece**: See where your piece will land
- **Hold System**: Save a piece for later
- **Haptic Feedback**: Feel every match and combo
- **High Scores**: Local storage with Game Center support (coming soon)

## 📁 Project Structure

```
dc-threetris/
├── App.tsx              # Main app component
├── src/
│   ├── components/      # UI components
│   │   ├── Board.tsx
│   │   ├── Jewel.tsx
│   │   └── PiecePreview.tsx
│   ├── game/
│   │   └── engine.ts    # Core game logic
│   ├── screens/
│   │   ├── MenuScreen.tsx
│   │   ├── GameScreen.tsx
│   │   ├── GameOverScreen.tsx
│   │   └── PauseScreen.tsx
│   └── types/
│       └── game.ts      # TypeScript types
├── docs/
│   ├── PRD.md           # Product requirements
│   └── GAME-DESIGN.md   # Game design document
└── assets/              # Images and sounds
```

## 🛠 Tech Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - Development and build tooling
- **TypeScript** - Type safety
- **expo-haptics** - Haptic feedback
- **AsyncStorage** - Local data persistence

## 📱 Building for Production

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```

## 📄 License

MIT

## 👨‍💻 Credits

Created by David + Nero 🐈‍⬛
