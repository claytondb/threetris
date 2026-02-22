import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Dimensions,
  PanResponder,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { Board, PiecePreview, NextPieces } from '../components';
import {
  GameState,
  Piece,
  BOARD_WIDTH,
  BOARD_HEIGHT,
  CELL_SIZE,
} from '../types/game';
import {
  initGameState,
  createPiece,
  movePiece,
  tryRotate,
  lockPiece,
  findMatches,
  clearMatches,
  applyGravity,
  calculateMatchScore,
  countClearedCells,
  hardDrop,
  isGameOver,
  getDropSpeed,
  calculateLevel,
} from '../game/engine';

interface GameScreenProps {
  onGameOver: (score: number, level: number, lines: number) => void;
  onPause: () => void;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Calculate cell size to fit screen
const maxBoardWidth = screenWidth * 0.7;
const maxBoardHeight = screenHeight * 0.75;
const cellFromWidth = Math.floor(maxBoardWidth / BOARD_WIDTH);
const cellFromHeight = Math.floor(maxBoardHeight / BOARD_HEIGHT);
const GAME_CELL_SIZE = Math.min(cellFromWidth, cellFromHeight, CELL_SIZE);

export const GameScreen: React.FC<GameScreenProps> = ({ onGameOver, onPause }) => {
  const [gameState, setGameState] = useState<GameState>(initGameState());
  const [isProcessing, setIsProcessing] = useState(false);
  const dropTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Handle piece drop
  const dropPiece = useCallback(() => {
    if (gameState.isPaused || gameState.isGameOver || isProcessing) return;

    setGameState(prev => {
      if (!prev.currentPiece) return prev;

      const moved = movePiece(prev.board, prev.currentPiece, 0, 1);
      
      if (moved) {
        return { ...prev, currentPiece: moved };
      } else {
        // Piece can't move down - lock it
        return prev;
      }
    });
  }, [gameState.isPaused, gameState.isGameOver, isProcessing]);

  // Lock and process piece
  const lockAndProcess = useCallback(async () => {
    if (!gameState.currentPiece || isProcessing) return;

    setIsProcessing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    let board = lockPiece(gameState.board, gameState.currentPiece);
    let combo = 1;
    let totalScore = 0;
    let totalCleared = 0;

    // Process matches and cascades
    let hasMatches = true;
    while (hasMatches) {
      const matches = findMatches(board);
      
      if (matches.length > 0) {
        totalScore += calculateMatchScore(matches, combo);
        totalCleared += countClearedCells(matches);
        board = clearMatches(board, matches);
        
        // Apply gravity
        let fell = true;
        while (fell) {
          const result = applyGravity(board);
          board = result.board;
          fell = result.fell;
        }
        
        combo++;
        Haptics.impactAsync(
          combo >= 3
            ? Haptics.ImpactFeedbackStyle.Heavy
            : Haptics.ImpactFeedbackStyle.Light
        );
        
        // Small delay for visual effect (would be animated in full version)
        await new Promise(resolve => setTimeout(resolve, 100));
      } else {
        hasMatches = false;
      }
    }

    // Spawn next piece
    const nextPiece = gameState.nextPieces[0];
    const newNextPieces = [...gameState.nextPieces.slice(1), createPiece()];
    
    // Check game over
    if (isGameOver(board, nextPiece)) {
      const finalScore = gameState.score + totalScore;
      const finalLines = gameState.linesCleared + Math.floor(totalCleared / BOARD_WIDTH);
      const finalLevel = calculateLevel(finalLines);
      setGameState(prev => ({
        ...prev,
        board,
        score: finalScore,
        linesCleared: finalLines,
        level: finalLevel,
        isGameOver: true,
        currentPiece: null,
      }));
      onGameOver(finalScore, finalLevel, finalLines);
    } else {
      const newLines = gameState.linesCleared + Math.floor(totalCleared / BOARD_WIDTH);
      setGameState(prev => ({
        ...prev,
        board,
        currentPiece: nextPiece,
        nextPieces: newNextPieces,
        score: prev.score + totalScore,
        linesCleared: newLines,
        level: calculateLevel(newLines),
        combo: combo > 1 ? combo : 0,
        canHold: true,
      }));
    }

    setIsProcessing(false);
  }, [gameState, isProcessing, onGameOver]);

  // Check if piece should lock
  useEffect(() => {
    if (!gameState.currentPiece || gameState.isPaused || isProcessing) return;

    const canMoveDown = movePiece(
      gameState.board,
      gameState.currentPiece,
      0,
      1
    );

    if (!canMoveDown) {
      // Piece can't move down, start lock delay
      const lockTimeout = setTimeout(() => {
        lockAndProcess();
      }, 500); // Lock delay

      return () => clearTimeout(lockTimeout);
    }
  }, [gameState.currentPiece, gameState.board, gameState.isPaused, isProcessing, lockAndProcess]);

  // Auto-drop timer
  useEffect(() => {
    if (gameState.isPaused || gameState.isGameOver) {
      if (dropTimerRef.current) {
        clearInterval(dropTimerRef.current);
      }
      return;
    }

    const speed = getDropSpeed(gameState.level);
    dropTimerRef.current = setInterval(dropPiece, speed);

    return () => {
      if (dropTimerRef.current) {
        clearInterval(dropTimerRef.current);
      }
    };
  }, [gameState.level, gameState.isPaused, gameState.isGameOver, dropPiece]);

  // Controls
  const moveLeft = () => {
    if (!gameState.currentPiece || gameState.isPaused) return;
    const moved = movePiece(gameState.board, gameState.currentPiece, -1, 0);
    if (moved) {
      Haptics.selectionAsync();
      setGameState(prev => ({ ...prev, currentPiece: moved }));
    }
  };

  const moveRight = () => {
    if (!gameState.currentPiece || gameState.isPaused) return;
    const moved = movePiece(gameState.board, gameState.currentPiece, 1, 0);
    if (moved) {
      Haptics.selectionAsync();
      setGameState(prev => ({ ...prev, currentPiece: moved }));
    }
  };

  const rotate = () => {
    if (!gameState.currentPiece || gameState.isPaused) return;
    const rotated = tryRotate(gameState.board, gameState.currentPiece);
    if (rotated) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setGameState(prev => ({ ...prev, currentPiece: rotated }));
    }
  };

  const softDrop = () => {
    dropPiece();
  };

  const doHardDrop = () => {
    if (!gameState.currentPiece || gameState.isPaused || isProcessing) return;
    const { piece } = hardDrop(gameState.board, gameState.currentPiece);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setGameState(prev => ({ ...prev, currentPiece: piece }));
    // Lock will happen via the useEffect
  };

  const holdPiece = () => {
    if (!gameState.currentPiece || !gameState.canHold || gameState.isPaused) return;
    
    Haptics.selectionAsync();
    
    setGameState(prev => {
      const pieceToHold = createPiece(prev.currentPiece!.type);
      // Reset position for held piece
      pieceToHold.shape = prev.currentPiece!.shape;
      
      if (prev.heldPiece) {
        // Swap with held piece
        const newCurrent = createPiece(prev.heldPiece.type);
        newCurrent.shape = prev.heldPiece.shape;
        return {
          ...prev,
          currentPiece: newCurrent,
          heldPiece: pieceToHold,
          canHold: false,
        };
      } else {
        // Hold current, get next
        return {
          ...prev,
          currentPiece: prev.nextPieces[0],
          nextPieces: [...prev.nextPieces.slice(1), createPiece()],
          heldPiece: pieceToHold,
          canHold: false,
        };
      }
    });
  };

  // Gesture handling
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {},
      onPanResponderMove: (_, gestureState) => {
        // Handle swipes
      },
      onPanResponderRelease: (_, gestureState) => {
        const { dx, dy, vx, vy } = gestureState;
        const SWIPE_THRESHOLD = 30;
        const VELOCITY_THRESHOLD = 0.3;

        // Determine swipe direction
        if (Math.abs(dx) > Math.abs(dy)) {
          // Horizontal swipe
          if (dx > SWIPE_THRESHOLD || vx > VELOCITY_THRESHOLD) {
            moveRight();
          } else if (dx < -SWIPE_THRESHOLD || vx < -VELOCITY_THRESHOLD) {
            moveLeft();
          }
        } else {
          // Vertical swipe
          if (dy > SWIPE_THRESHOLD * 2 || vy > VELOCITY_THRESHOLD) {
            doHardDrop();
          } else if (dy < -SWIPE_THRESHOLD) {
            holdPiece();
          }
        }

        // Tap to rotate (small movement)
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
          rotate();
        }
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.scoreContainer}>
          <Text style={styles.label}>SCORE</Text>
          <Text style={styles.score}>{gameState.score.toLocaleString()}</Text>
        </View>
        <View style={styles.levelContainer}>
          <Text style={styles.label}>LEVEL</Text>
          <Text style={styles.level}>{gameState.level}</Text>
        </View>
        <TouchableOpacity onPress={onPause} style={styles.pauseButton}>
          <Text style={styles.pauseIcon}>⏸</Text>
        </TouchableOpacity>
      </View>

      {/* Game Area */}
      <View style={styles.gameArea}>
        {/* Board */}
        <View {...panResponder.panHandlers} style={styles.boardWrapper}>
          <Board
            board={gameState.board}
            currentPiece={gameState.currentPiece}
            cellSize={GAME_CELL_SIZE}
          />
        </View>

        {/* Side Panel */}
        <View style={styles.sidePanel}>
          <NextPieces pieces={gameState.nextPieces} cellSize={GAME_CELL_SIZE * 0.6} />
          <PiecePreview
            piece={gameState.heldPiece}
            title="HOLD"
            cellSize={GAME_CELL_SIZE * 0.6}
          />
        </View>
      </View>

      {/* Combo indicator */}
      {gameState.combo > 1 && (
        <View style={styles.comboContainer}>
          <Text style={styles.comboText}>COMBO ×{gameState.combo}</Text>
        </View>
      )}

      {/* Touch controls hint */}
      <View style={styles.controlsHint}>
        <Text style={styles.hintText}>Swipe: Move • Tap: Rotate • Swipe ↓: Drop • Swipe ↑: Hold</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  scoreContainer: {
    alignItems: 'flex-start',
  },
  levelContainer: {
    alignItems: 'center',
  },
  label: {
    color: '#8B8B9A',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  score: {
    color: '#EAEAEA',
    fontSize: 28,
    fontWeight: 'bold',
  },
  level: {
    color: '#E94560',
    fontSize: 28,
    fontWeight: 'bold',
  },
  pauseButton: {
    padding: 10,
  },
  pauseIcon: {
    fontSize: 28,
  },
  gameArea: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingHorizontal: 10,
  },
  boardWrapper: {
    marginRight: 15,
  },
  sidePanel: {
    paddingTop: 10,
  },
  comboContainer: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  comboText: {
    color: '#E94560',
    fontSize: 24,
    fontWeight: 'bold',
    textShadowColor: '#E94560',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  controlsHint: {
    paddingVertical: 15,
    alignItems: 'center',
  },
  hintText: {
    color: '#4A4A6A',
    fontSize: 12,
  },
});
