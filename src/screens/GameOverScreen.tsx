import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Share,
} from 'react-native';
import * as Haptics from 'expo-haptics';

interface GameOverScreenProps {
  score: number;
  highScore: number;
  isNewHighScore: boolean;
  level: number;
  linesCleared: number;
  onRetry: () => void;
  onMenu: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({
  score,
  highScore,
  isNewHighScore,
  level,
  linesCleared,
  onRetry,
  onMenu,
}) => {
  const handleRetry = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onRetry();
  };

  const handleMenu = () => {
    Haptics.selectionAsync();
    onMenu();
  };

  const handleShare = async () => {
    Haptics.selectionAsync();
    try {
      await Share.share({
        message: `I scored ${score.toLocaleString()} points in Threetris! 💎 Can you beat that?`,
      });
    } catch (error) {
      console.log('Share error:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>GAME OVER</Text>

      {/* Score */}
      <View style={styles.scoreContainer}>
        <Text style={styles.scoreValue}>{score.toLocaleString()}</Text>
        <Text style={styles.scoreLabel}>SCORE</Text>
      </View>

      {/* New High Score */}
      {isNewHighScore && (
        <View style={styles.newHighScore}>
          <Text style={styles.newHighScoreText}>🎉 NEW HIGH SCORE! 🎉</Text>
        </View>
      )}

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{level}</Text>
          <Text style={styles.statLabel}>Level</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{linesCleared}</Text>
          <Text style={styles.statLabel}>Lines</Text>
        </View>
      </View>

      {/* Best Score */}
      {!isNewHighScore && (
        <View style={styles.bestScore}>
          <Text style={styles.bestScoreLabel}>Best: {highScore.toLocaleString()}</Text>
        </View>
      )}

      {/* Buttons */}
      <TouchableOpacity
        style={styles.retryButton}
        onPress={handleRetry}
        activeOpacity={0.8}
      >
        <Text style={styles.retryIcon}>↻</Text>
        <Text style={styles.retryText}>RETRY</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuButton}
        onPress={handleMenu}
        activeOpacity={0.8}
      >
        <Text style={styles.menuIcon}>🏠</Text>
        <Text style={styles.menuText}>MENU</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.shareButton}
        onPress={handleShare}
        activeOpacity={0.8}
      >
        <Text style={styles.shareIcon}>📤</Text>
        <Text style={styles.shareText}>SHARE</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#E94560',
    marginBottom: 30,
    letterSpacing: 3,
  },
  scoreContainer: {
    alignItems: 'center',
    backgroundColor: '#16213E',
    paddingVertical: 25,
    paddingHorizontal: 50,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#2A2A4E',
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#EAEAEA',
  },
  scoreLabel: {
    fontSize: 14,
    color: '#8B8B9A',
    letterSpacing: 2,
    marginTop: 5,
  },
  newHighScore: {
    marginBottom: 20,
  },
  newHighScoreText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FDD835',
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  stat: {
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#EAEAEA',
  },
  statLabel: {
    fontSize: 12,
    color: '#8B8B9A',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#2A2A4E',
  },
  bestScore: {
    marginBottom: 30,
  },
  bestScoreLabel: {
    fontSize: 14,
    color: '#8B8B9A',
  },
  retryButton: {
    backgroundColor: '#E94560',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 50,
    borderRadius: 25,
    marginBottom: 15,
    width: '100%',
  },
  retryIcon: {
    fontSize: 20,
    color: '#FFFFFF',
    marginRight: 10,
  },
  retryText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  menuButton: {
    backgroundColor: '#16213E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 50,
    borderRadius: 25,
    marginBottom: 15,
    width: '100%',
    borderWidth: 1,
    borderColor: '#2A2A4E',
  },
  menuIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  menuText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#EAEAEA',
    letterSpacing: 1,
  },
  shareButton: {
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 50,
    borderRadius: 25,
    width: '100%',
    borderWidth: 1,
    borderColor: '#4A4A6A',
  },
  shareIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  shareText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B8B9A',
    letterSpacing: 1,
  },
});
