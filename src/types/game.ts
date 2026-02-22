// Threetris Game Types

export type JewelColor = 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple';

export const JEWEL_COLORS: JewelColor[] = ['red', 'orange', 'yellow', 'green', 'blue', 'purple'];

export const JEWEL_HEX: Record<JewelColor, string> = {
  red: '#E53935',
  orange: '#FB8C00',
  yellow: '#FDD835',
  green: '#43A047',
  blue: '#1E88E5',
  purple: '#8E24AA',
};

export type PieceType = 'I' | 'O' | 'T' | 'S' | 'Z' | 'L' | 'J';

export interface Cell {
  color: JewelColor | null;
  isGhost?: boolean;
  isMatched?: boolean;
  isFalling?: boolean;
}

export interface Position {
  x: number;
  y: number;
}

export interface Piece {
  type: PieceType;
  shape: (JewelColor | null)[][];
  position: Position;
  rotation: number;
}

export interface GameState {
  board: Cell[][];
  currentPiece: Piece | null;
  nextPieces: Piece[];
  heldPiece: Piece | null;
  canHold: boolean;
  score: number;
  level: number;
  linesCleared: number;
  combo: number;
  isGameOver: boolean;
  isPaused: boolean;
}

export interface MatchResult {
  cells: Position[];
  color: JewelColor;
}

// Piece shapes (1 = filled, 0 = empty)
// We'll fill colors randomly
export const PIECE_SHAPES: Record<PieceType, number[][]> = {
  I: [
    [1, 1, 1, 1],
  ],
  O: [
    [1, 1],
    [1, 1],
  ],
  T: [
    [1, 1, 1],
    [0, 1, 0],
  ],
  S: [
    [0, 1, 1],
    [1, 1, 0],
  ],
  Z: [
    [1, 1, 0],
    [0, 1, 1],
  ],
  L: [
    [1, 0],
    [1, 0],
    [1, 1],
  ],
  J: [
    [0, 1],
    [0, 1],
    [1, 1],
  ],
};

export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;
export const CELL_SIZE = 32;
