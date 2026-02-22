// Basic tests for game engine
import {
  createEmptyBoard,
  createPiece,
  findMatches,
  clearMatches,
  applyGravity,
  rotateShape,
  isValidPosition,
  lockPiece,
} from '../engine';
import { Cell, JewelColor, BOARD_WIDTH, BOARD_HEIGHT } from '../../types/game';

describe('Game Engine', () => {
  describe('createEmptyBoard', () => {
    it('creates a 10x20 board', () => {
      const board = createEmptyBoard();
      expect(board.length).toBe(BOARD_HEIGHT);
      expect(board[0].length).toBe(BOARD_WIDTH);
    });

    it('all cells are empty', () => {
      const board = createEmptyBoard();
      board.forEach(row => {
        row.forEach(cell => {
          expect(cell.color).toBeNull();
        });
      });
    });
  });

  describe('findMatches', () => {
    it('finds horizontal match of 3', () => {
      const board = createEmptyBoard();
      // Place 3 red jewels horizontally
      board[19][0] = { color: 'red' };
      board[19][1] = { color: 'red' };
      board[19][2] = { color: 'red' };

      const matches = findMatches(board);
      expect(matches.length).toBe(1);
      expect(matches[0].color).toBe('red');
      expect(matches[0].cells.length).toBe(3);
    });

    it('finds vertical match of 3', () => {
      const board = createEmptyBoard();
      // Place 3 blue jewels vertically
      board[17][0] = { color: 'blue' };
      board[18][0] = { color: 'blue' };
      board[19][0] = { color: 'blue' };

      const matches = findMatches(board);
      expect(matches.length).toBe(1);
      expect(matches[0].color).toBe('blue');
      expect(matches[0].cells.length).toBe(3);
    });

    it('finds match of 4', () => {
      const board = createEmptyBoard();
      board[19][0] = { color: 'green' };
      board[19][1] = { color: 'green' };
      board[19][2] = { color: 'green' };
      board[19][3] = { color: 'green' };

      const matches = findMatches(board);
      expect(matches.length).toBe(1);
      expect(matches[0].cells.length).toBe(4);
    });

    it('does not match 2 jewels', () => {
      const board = createEmptyBoard();
      board[19][0] = { color: 'red' };
      board[19][1] = { color: 'red' };

      const matches = findMatches(board);
      expect(matches.length).toBe(0);
    });
  });

  describe('clearMatches', () => {
    it('removes matched cells', () => {
      const board = createEmptyBoard();
      board[19][0] = { color: 'red' };
      board[19][1] = { color: 'red' };
      board[19][2] = { color: 'red' };

      const matches = findMatches(board);
      const cleared = clearMatches(board, matches);

      expect(cleared[19][0].color).toBeNull();
      expect(cleared[19][1].color).toBeNull();
      expect(cleared[19][2].color).toBeNull();
    });
  });

  describe('applyGravity', () => {
    it('makes floating jewels fall', () => {
      const board = createEmptyBoard();
      // Place a jewel in the air
      board[10][5] = { color: 'purple' };

      const result = applyGravity(board);
      
      expect(result.fell).toBe(true);
      expect(result.board[10][5].color).toBeNull();
      expect(result.board[19][5].color).toBe('purple');
    });

    it('stacks jewels correctly', () => {
      const board = createEmptyBoard();
      board[19][0] = { color: 'red' };
      board[10][0] = { color: 'blue' };

      const result = applyGravity(board);
      
      expect(result.board[19][0].color).toBe('red');
      expect(result.board[18][0].color).toBe('blue');
    });
  });

  describe('rotateShape', () => {
    it('rotates a shape 90 degrees', () => {
      const shape: (JewelColor | null)[][] = [
        ['red', 'blue'],
        ['green', null],
      ];

      const rotated = rotateShape(shape);
      
      expect(rotated[0][0]).toBe('green');
      expect(rotated[0][1]).toBe('red');
      expect(rotated[1][0]).toBeNull();
      expect(rotated[1][1]).toBe('blue');
    });
  });

  describe('createPiece', () => {
    it('creates a piece with colors', () => {
      const piece = createPiece('I');
      
      expect(piece.type).toBe('I');
      expect(piece.shape[0].length).toBe(4); // I-piece is 4 wide
      // All cells should have a color
      piece.shape.forEach(row => {
        row.forEach(cell => {
          if (cell !== null) {
            expect(['red', 'orange', 'yellow', 'green', 'blue', 'purple']).toContain(cell);
          }
        });
      });
    });
  });
});
