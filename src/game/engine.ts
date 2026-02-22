// Threetris Game Engine

import {
  GameState,
  Piece,
  PieceType,
  Cell,
  Position,
  JewelColor,
  MatchResult,
  PIECE_SHAPES,
  JEWEL_COLORS,
  BOARD_WIDTH,
  BOARD_HEIGHT,
} from '../types/game';

// Create empty board
export function createEmptyBoard(): Cell[][] {
  return Array(BOARD_HEIGHT)
    .fill(null)
    .map(() =>
      Array(BOARD_WIDTH)
        .fill(null)
        .map(() => ({ color: null }))
    );
}

// Get random jewel color
export function getRandomColor(): JewelColor {
  return JEWEL_COLORS[Math.floor(Math.random() * JEWEL_COLORS.length)];
}

// Get random piece type
export function getRandomPieceType(): PieceType {
  const types: PieceType[] = ['I', 'O', 'T', 'S', 'Z', 'L', 'J'];
  return types[Math.floor(Math.random() * types.length)];
}

// Create a new piece with random colors
export function createPiece(type?: PieceType): Piece {
  const pieceType = type || getRandomPieceType();
  const shapeTemplate = PIECE_SHAPES[pieceType];
  
  // Fill shape with random colors
  const shape: (JewelColor | null)[][] = shapeTemplate.map(row =>
    row.map(cell => (cell === 1 ? getRandomColor() : null))
  );

  // Calculate starting position (centered at top)
  const width = shape[0].length;
  const startX = Math.floor((BOARD_WIDTH - width) / 2);

  return {
    type: pieceType,
    shape,
    position: { x: startX, y: 0 },
    rotation: 0,
  };
}

// Rotate a piece shape 90 degrees clockwise
export function rotateShape(shape: (JewelColor | null)[][]): (JewelColor | null)[][] {
  const rows = shape.length;
  const cols = shape[0].length;
  const rotated: (JewelColor | null)[][] = [];
  
  for (let c = 0; c < cols; c++) {
    const newRow: (JewelColor | null)[] = [];
    for (let r = rows - 1; r >= 0; r--) {
      newRow.push(shape[r][c]);
    }
    rotated.push(newRow);
  }
  
  return rotated;
}

// Check if piece position is valid
export function isValidPosition(
  board: Cell[][],
  shape: (JewelColor | null)[][],
  position: Position
): boolean {
  for (let y = 0; y < shape.length; y++) {
    for (let x = 0; x < shape[y].length; x++) {
      if (shape[y][x] !== null) {
        const boardX = position.x + x;
        const boardY = position.y + y;
        
        // Check bounds
        if (boardX < 0 || boardX >= BOARD_WIDTH) return false;
        if (boardY >= BOARD_HEIGHT) return false;
        
        // Check collision (only if below the top)
        if (boardY >= 0 && board[boardY][boardX].color !== null) {
          return false;
        }
      }
    }
  }
  return true;
}

// Wall kick offsets for rotation
const WALL_KICKS: Position[] = [
  { x: 0, y: 0 },
  { x: -1, y: 0 },
  { x: 1, y: 0 },
  { x: 0, y: -1 },
  { x: -1, y: -1 },
  { x: 1, y: -1 },
];

// Try to rotate piece with wall kicks
export function tryRotate(board: Cell[][], piece: Piece): Piece | null {
  const rotatedShape = rotateShape(piece.shape);
  
  for (const kick of WALL_KICKS) {
    const newPosition = {
      x: piece.position.x + kick.x,
      y: piece.position.y + kick.y,
    };
    
    if (isValidPosition(board, rotatedShape, newPosition)) {
      return {
        ...piece,
        shape: rotatedShape,
        position: newPosition,
        rotation: (piece.rotation + 1) % 4,
      };
    }
  }
  
  return null; // Rotation not possible
}

// Move piece in a direction
export function movePiece(
  board: Cell[][],
  piece: Piece,
  dx: number,
  dy: number
): Piece | null {
  const newPosition = {
    x: piece.position.x + dx,
    y: piece.position.y + dy,
  };
  
  if (isValidPosition(board, piece.shape, newPosition)) {
    return { ...piece, position: newPosition };
  }
  
  return null;
}

// Lock piece onto board
export function lockPiece(board: Cell[][], piece: Piece): Cell[][] {
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));
  
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      const color = piece.shape[y][x];
      if (color !== null) {
        const boardX = piece.position.x + x;
        const boardY = piece.position.y + y;
        
        if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
          newBoard[boardY][boardX] = { color };
        }
      }
    }
  }
  
  return newBoard;
}

// Find all matches on the board (3+ in a row horizontally or vertically)
export function findMatches(board: Cell[][]): MatchResult[] {
  const matches: MatchResult[] = [];
  const matchedCells = new Set<string>();
  
  const addMatch = (cells: Position[], color: JewelColor) => {
    const key = cells.map(c => `${c.x},${c.y}`).sort().join('|');
    if (!matchedCells.has(key)) {
      matches.push({ cells, color });
      cells.forEach(c => matchedCells.add(`${c.x},${c.y}`));
    }
  };
  
  // Check horizontal matches
  for (let y = 0; y < BOARD_HEIGHT; y++) {
    let matchStart = 0;
    let currentColor: JewelColor | null = null;
    let matchLength = 0;
    
    for (let x = 0; x <= BOARD_WIDTH; x++) {
      const cellColor = x < BOARD_WIDTH ? board[y][x].color : null;
      
      if (cellColor === currentColor && cellColor !== null) {
        matchLength++;
      } else {
        if (matchLength >= 3 && currentColor !== null) {
          const cells: Position[] = [];
          for (let i = matchStart; i < matchStart + matchLength; i++) {
            cells.push({ x: i, y });
          }
          addMatch(cells, currentColor);
        }
        matchStart = x;
        currentColor = cellColor;
        matchLength = 1;
      }
    }
  }
  
  // Check vertical matches
  for (let x = 0; x < BOARD_WIDTH; x++) {
    let matchStart = 0;
    let currentColor: JewelColor | null = null;
    let matchLength = 0;
    
    for (let y = 0; y <= BOARD_HEIGHT; y++) {
      const cellColor = y < BOARD_HEIGHT ? board[y][x].color : null;
      
      if (cellColor === currentColor && cellColor !== null) {
        matchLength++;
      } else {
        if (matchLength >= 3 && currentColor !== null) {
          const cells: Position[] = [];
          for (let i = matchStart; i < matchStart + matchLength; i++) {
            cells.push({ x, y: i });
          }
          addMatch(cells, currentColor);
        }
        matchStart = y;
        currentColor = cellColor;
        matchLength = 1;
      }
    }
  }
  
  return matches;
}

// Clear matched cells and return updated board
export function clearMatches(board: Cell[][], matches: MatchResult[]): Cell[][] {
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));
  
  for (const match of matches) {
    for (const pos of match.cells) {
      newBoard[pos.y][pos.x] = { color: null };
    }
  }
  
  return newBoard;
}

// Apply gravity - make jewels fall down
export function applyGravity(board: Cell[][]): { board: Cell[][]; fell: boolean } {
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));
  let fell = false;
  
  // Process column by column, bottom to top
  for (let x = 0; x < BOARD_WIDTH; x++) {
    let writeY = BOARD_HEIGHT - 1;
    
    for (let y = BOARD_HEIGHT - 1; y >= 0; y--) {
      if (newBoard[y][x].color !== null) {
        if (y !== writeY) {
          newBoard[writeY][x] = { ...newBoard[y][x] };
          newBoard[y][x] = { color: null };
          fell = true;
        }
        writeY--;
      }
    }
  }
  
  return { board: newBoard, fell };
}

// Calculate score for matches
export function calculateMatchScore(matches: MatchResult[], combo: number): number {
  let score = 0;
  
  for (const match of matches) {
    const size = match.cells.length;
    if (size === 3) score += 100;
    else if (size === 4) score += 200;
    else if (size === 5) score += 400;
    else score += 400 + (size - 5) * 100;
  }
  
  return score * combo;
}

// Get ghost piece position (where piece will land)
export function getGhostPosition(board: Cell[][], piece: Piece): Position {
  let ghostY = piece.position.y;
  
  while (isValidPosition(board, piece.shape, { x: piece.position.x, y: ghostY + 1 })) {
    ghostY++;
  }
  
  return { x: piece.position.x, y: ghostY };
}

// Hard drop - instantly drop piece to bottom
export function hardDrop(board: Cell[][], piece: Piece): { piece: Piece; distance: number } {
  const ghostPos = getGhostPosition(board, piece);
  const distance = ghostPos.y - piece.position.y;
  
  return {
    piece: { ...piece, position: ghostPos },
    distance,
  };
}

// Check if game is over (new piece can't spawn)
export function isGameOver(board: Cell[][], piece: Piece): boolean {
  return !isValidPosition(board, piece.shape, piece.position);
}

// Calculate level based on lines cleared
export function calculateLevel(linesCleared: number): number {
  return Math.floor(linesCleared / 10) + 1;
}

// Get drop speed in milliseconds based on level
export function getDropSpeed(level: number): number {
  if (level <= 5) return 1500;
  if (level <= 10) return 1000;
  if (level <= 15) return 700;
  if (level <= 20) return 500;
  if (level <= 30) return 350;
  return 250;
}

// Count total cells cleared in matches
export function countClearedCells(matches: MatchResult[]): number {
  const uniqueCells = new Set<string>();
  for (const match of matches) {
    for (const pos of match.cells) {
      uniqueCells.add(`${pos.x},${pos.y}`);
    }
  }
  return uniqueCells.size;
}

// Initialize game state
export function initGameState(): GameState {
  return {
    board: createEmptyBoard(),
    currentPiece: createPiece(),
    nextPieces: [createPiece(), createPiece(), createPiece()],
    heldPiece: null,
    canHold: true,
    score: 0,
    level: 1,
    linesCleared: 0,
    combo: 0,
    isGameOver: false,
    isPaused: false,
  };
}
