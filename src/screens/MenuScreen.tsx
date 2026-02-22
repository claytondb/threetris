import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import * as Haptics from 'expo-haptics';

interface MenuScreenProps {
  onStartGame: (mode: 'marathon' | 'sprint') => void;
  highScore: number;
}

const { height: screenHeight } = Dimensions.get('window');

export const MenuScreen: React.FC<MenuScreenProps> = ({ onStartGame, highScore }) => {
  const handlePress = (mode: 'marathon' | 'sprint') => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onStartGame(mode);
  };

  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Text style={styles.logoGem}>◆</Text>
        <Text style={styles.logoText}>THREETRIS</Text>
        <Text style={styles.logoGem}>◆</Text>
      </View>

      <Text style={styles.tagline}>Match 3 meets falling blocks</Text>

      {/* High Score */}
      {highScore > 0 && (
        <View style={styles.highScoreContainer}>
          <Text style={styles.highScoreLabel}>HIGH SCORE</Text>
          <Text style={styles.highScore}>{highScore.toLocaleString()}</Text>
        </View>
      )}

      {/* Play Button */}
      <TouchableOpacity
        style={styles.playButton}
        onPress={() => handlePress('marathon')}
        activeOpacity={0.8}
      >
        <Text style={styles.playIcon}>▶</Text>
        <Text style={styles.playText}>PLAY</Text>
      </TouchableOpacity>

      {/* Mode Buttons */}
      <View style={styles.modeButtons}>
        <TouchableOpacity
          style={styles.modeButton}
          onPress={() => handlePress('marathon')}
          activeOpacity={0.8}
        >
          <Text style={styles.modeText}>MARATHON</Text>
          <Text style={styles.modeDesc}>Endless mode</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.modeButton}
          onPress={() => handlePress('sprint')}
          activeOpacity={0.8}
        >
          <Text style={styles.modeText}>SPRINT</Text>
          <Text style={styles.modeDesc}>Clear 40 lines</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.version}>v1.0.0</Text>
      </View>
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
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  logoGem: {
    fontSize: 32,
    color: '#E94560',
  },
  logoText: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#EAEAEA',
    marginHorizontal: 10,
    letterSpacing: 3,
  },
  tagline: {
    fontSize: 16,
    color: '#8B8B9A',
    marginBottom: 40,
  },
  highScoreContainer: {
    alignItems: 'center',
    marginBottom: 30,
    backgroundColor: '#16213E',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  highScoreLabel: {
    fontSize: 12,
    color: '#8B8B9A',
    letterSpacing: 2,
    marginBottom: 5,
  },
  highScore: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FDD835',
  },
  playButton: {
    backgroundColor: '#E94560',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginBottom: 30,
    shadowColor: '#E94560',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  playIcon: {
    fontSize: 20,
    color: '#FFFFFF',
    marginRight: 10,
  },
  playText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  modeButtons: {
    width: '100%',
  },
  modeButton: {
    backgroundColor: '#16213E',
    paddingVertical: 18,
    paddingHorizontal: 25,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A2A4E',
  },
  modeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#EAEAEA',
    letterSpacing: 1,
  },
  modeDesc: {
    fontSize: 12,
    color: '#8B8B9A',
    marginTop: 4,
  },
  footer: {
    position: 'absolute',
    bottom: 40,
  },
  version: {
    fontSize: 12,
    color: '#4A4A6A',
  },
});
