import React, { useState, useEffect, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MenuScreen, GameScreen, GameOverScreen, PauseScreen } from './src/screens';

type Screen = 'menu' | 'game' | 'gameover';
type GameMode = 'marathon' | 'sprint';

const HIGH_SCORE_KEY = '@threetris_high_score';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('menu');
  const [gameMode, setGameMode] = useState<GameMode>('marathon');
  const [isPaused, setIsPaused] = useState(false);
  const [lastScore, setLastScore] = useState(0);
  const [lastLevel, setLastLevel] = useState(1);
  const [lastLines, setLastLines] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isNewHighScore, setIsNewHighScore] = useState(false);
  const [gameKey, setGameKey] = useState(0); // Force re-render of game

  // Load high score on mount
  useEffect(() => {
    loadHighScore();
  }, []);

  const loadHighScore = async () => {
    try {
      const stored = await AsyncStorage.getItem(HIGH_SCORE_KEY);
      if (stored !== null) {
        setHighScore(parseInt(stored, 10));
      }
    } catch (error) {
      console.log('Error loading high score:', error);
    }
  };

  const saveHighScore = async (score: number) => {
    try {
      await AsyncStorage.setItem(HIGH_SCORE_KEY, score.toString());
      setHighScore(score);
    } catch (error) {
      console.log('Error saving high score:', error);
    }
  };

  const handleStartGame = useCallback((mode: GameMode) => {
    setGameMode(mode);
    setCurrentScreen('game');
    setIsPaused(false);
    setGameKey(prev => prev + 1);
  }, []);

  const handleGameOver = useCallback((score: number, level: number = 1, lines: number = 0) => {
    setLastScore(score);
    setLastLevel(level);
    setLastLines(lines);

    if (score > highScore) {
      setIsNewHighScore(true);
      saveHighScore(score);
    } else {
      setIsNewHighScore(false);
    }

    setCurrentScreen('gameover');
  }, [highScore]);

  const handlePause = useCallback(() => {
    setIsPaused(true);
  }, []);

  const handleResume = useCallback(() => {
    setIsPaused(false);
  }, []);

  const handleRestart = useCallback(() => {
    setIsPaused(false);
    setGameKey(prev => prev + 1);
  }, []);

  const handleRetry = useCallback(() => {
    setCurrentScreen('game');
    setGameKey(prev => prev + 1);
  }, []);

  const handleMenu = useCallback(() => {
    setCurrentScreen('menu');
    setIsPaused(false);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {currentScreen === 'menu' && (
        <MenuScreen
          onStartGame={handleStartGame}
          highScore={highScore}
        />
      )}

      {currentScreen === 'game' && (
        <>
          <GameScreen
            key={gameKey}
            onGameOver={handleGameOver}
            onPause={handlePause}
          />
          <PauseScreen
            visible={isPaused}
            onResume={handleResume}
            onRestart={handleRestart}
            onQuit={handleMenu}
          />
        </>
      )}

      {currentScreen === 'gameover' && (
        <GameOverScreen
          score={lastScore}
          highScore={highScore}
          isNewHighScore={isNewHighScore}
          level={lastLevel}
          linesCleared={lastLines}
          onRetry={handleRetry}
          onMenu={handleMenu}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
  },
});
