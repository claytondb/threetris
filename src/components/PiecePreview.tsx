import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Piece, CELL_SIZE } from '../types/game';
import { Jewel } from './Jewel';

interface PiecePreviewProps {
  piece: Piece | null;
  title: string;
  cellSize?: number;
}

export const PiecePreview: React.FC<PiecePreviewProps> = ({
  piece,
  title,
  cellSize = CELL_SIZE * 0.75,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.previewBox}>
        {piece ? (
          <View>
            {piece.shape.map((row, y) => (
              <View key={y} style={styles.row}>
                {row.map((color, x) => (
                  <View
                    key={x}
                    style={[styles.cell, { width: cellSize, height: cellSize }]}
                  >
                    {color && <Jewel color={color} size={cellSize} />}
                  </View>
                ))}
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.empty}>—</Text>
        )}
      </View>
    </View>
  );
};

interface NextPiecesProps {
  pieces: Piece[];
  cellSize?: number;
}

export const NextPieces: React.FC<NextPiecesProps> = ({
  pieces,
  cellSize = CELL_SIZE * 0.6,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>NEXT</Text>
      {pieces.map((piece, index) => (
        <View key={index} style={styles.nextPreviewBox}>
          {piece.shape.map((row, y) => (
            <View key={y} style={styles.row}>
              {row.map((color, x) => (
                <View
                  key={x}
                  style={[styles.cell, { width: cellSize, height: cellSize }]}
                >
                  {color && <Jewel color={color} size={cellSize} />}
                </View>
              ))}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    color: '#8B8B9A',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 6,
    letterSpacing: 1,
  },
  previewBox: {
    backgroundColor: '#16213E',
    padding: 8,
    borderRadius: 6,
    minWidth: 80,
    minHeight: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextPreviewBox: {
    backgroundColor: '#16213E',
    padding: 6,
    borderRadius: 4,
    marginBottom: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    color: '#4A4A6A',
    fontSize: 20,
  },
});
