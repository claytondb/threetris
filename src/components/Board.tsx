import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Cell, Piece, BOARD_WIDTH, BOARD_HEIGHT, CELL_SIZE } from '../types/game';
import { Jewel } from './Jewel';
import { getGhostPosition } from '../game/engine';

interface BoardProps {
  board: Cell[][];
  currentPiece: Piece | null;
  cellSize?: number;
  showGhost?: boolean;
}

export const Board: React.FC<BoardProps> = ({
  board,
  currentPiece,
  cellSize = CELL_SIZE,
  showGhost = true,
}) => {
  // Merge current piece and ghost onto display board
  const displayBoard = board.map(row => row.map(cell => ({ ...cell })));
  
  // Add ghost piece
  if (currentPiece && showGhost) {
    const ghostPos = getGhostPosition(board, currentPiece);
    for (let y = 0; y < currentPiece.shape.length; y++) {
      for (let x = 0; x < currentPiece.shape[y].length; x++) {
        const color = currentPiece.shape[y][x];
        if (color !== null) {
          const boardY = ghostPos.y + y;
          const boardX = ghostPos.x + x;
          if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
            if (displayBoard[boardY][boardX].color === null) {
              displayBoard[boardY][boardX] = { color, isGhost: true };
            }
          }
        }
      }
    }
  }
  
  // Add current piece
  if (currentPiece) {
    for (let y = 0; y < currentPiece.shape.length; y++) {
      for (let x = 0; x < currentPiece.shape[y].length; x++) {
        const color = currentPiece.shape[y][x];
        if (color !== null) {
          const boardY = currentPiece.position.y + y;
          const boardX = currentPiece.position.x + x;
          if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
            displayBoard[boardY][boardX] = { color, isGhost: false };
          }
        }
      }
    }
  }

  return (
    <View style={[styles.board, { width: BOARD_WIDTH * cellSize, height: BOARD_HEIGHT * cellSize }]}>
      {displayBoard.map((row, y) => (
        <View key={y} style={styles.row}>
          {row.map((cell, x) => (
            <View
              key={x}
              style={[
                styles.cell,
                {
                  width: cellSize,
                  height: cellSize,
                },
              ]}
            >
              {cell.color && (
                <Jewel
                  color={cell.color}
                  size={cellSize}
                  isGhost={cell.isGhost}
                  isMatched={cell.isMatched}
                />
              )}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  board: {
    backgroundColor: '#1A1A2E',
    borderWidth: 2,
    borderColor: '#16213E',
    borderRadius: 4,
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    borderWidth: 0.5,
    borderColor: '#2A2A4E',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
