import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Modal,
} from 'react-native';
import * as Haptics from 'expo-haptics';

interface PauseScreenProps {
  visible: boolean;
  onResume: () => void;
  onRestart: () => void;
  onQuit: () => void;
}

export const PauseScreen: React.FC<PauseScreenProps> = ({
  visible,
  onResume,
  onRestart,
  onQuit,
}) => {
  const handleResume = () => {
    Haptics.selectionAsync();
    onResume();
  };

  const handleRestart = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onRestart();
  };

  const handleQuit = () => {
    Haptics.selectionAsync();
    onQuit();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>PAUSED</Text>

          <TouchableOpacity
            style={styles.resumeButton}
            onPress={handleResume}
            activeOpacity={0.8}
          >
            <Text style={styles.resumeIcon}>▶</Text>
            <Text style={styles.resumeText}>RESUME</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={handleRestart}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonIcon}>↻</Text>
            <Text style={styles.buttonText}>RESTART</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={handleQuit}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonIcon}>🚪</Text>
            <Text style={styles.buttonText}>QUIT</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 15, 26, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: '#16213E',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    minWidth: 250,
    borderWidth: 2,
    borderColor: '#2A2A4E',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#EAEAEA',
    marginBottom: 30,
    letterSpacing: 3,
  },
  resumeButton: {
    backgroundColor: '#E94560',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 15,
    width: '100%',
  },
  resumeIcon: {
    fontSize: 16,
    color: '#FFFFFF',
    marginRight: 10,
  },
  resumeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  button: {
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 10,
    width: '100%',
    borderWidth: 1,
    borderColor: '#4A4A6A',
  },
  buttonIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B8B9A',
    letterSpacing: 1,
  },
});
