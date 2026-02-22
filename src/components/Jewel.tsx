import React from 'react';
import { View, StyleSheet } from 'react-native';
import { JewelColor, JEWEL_HEX, CELL_SIZE } from '../types/game';

interface JewelProps {
  color: JewelColor;
  size?: number;
  isGhost?: boolean;
  isMatched?: boolean;
}

export const Jewel: React.FC<JewelProps> = ({
  color,
  size = CELL_SIZE,
  isGhost = false,
  isMatched = false,
}) => {
  const baseColor = JEWEL_HEX[color];
  
  return (
    <View
      style={[
        styles.jewel,
        {
          width: size - 2,
          height: size - 2,
          backgroundColor: baseColor,
          opacity: isGhost ? 0.3 : isMatched ? 0.7 : 1,
          borderColor: isMatched ? '#FFFFFF' : darkenColor(baseColor),
        },
        isMatched && styles.matched,
      ]}
    >
      {/* Inner highlight */}
      <View
        style={[
          styles.highlight,
          {
            backgroundColor: lightenColor(baseColor),
          },
        ]}
      />
    </View>
  );
};

// Helper to darken a hex color
function darkenColor(hex: string): string {
  const r = Math.max(0, parseInt(hex.slice(1, 3), 16) - 40);
  const g = Math.max(0, parseInt(hex.slice(3, 5), 16) - 40);
  const b = Math.max(0, parseInt(hex.slice(5, 7), 16) - 40);
  return `rgb(${r}, ${g}, ${b})`;
}

// Helper to lighten a hex color
function lightenColor(hex: string): string {
  const r = Math.min(255, parseInt(hex.slice(1, 3), 16) + 60);
  const g = Math.min(255, parseInt(hex.slice(3, 5), 16) + 60);
  const b = Math.min(255, parseInt(hex.slice(5, 7), 16) + 60);
  return `rgba(${r}, ${g}, ${b}, 0.5)`;
}

const styles = StyleSheet.create({
  jewel: {
    borderRadius: 4,
    borderWidth: 2,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    overflow: 'hidden',
  },
  highlight: {
    width: '40%',
    height: '40%',
    borderRadius: 2,
    margin: 2,
  },
  matched: {
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
  },
});
