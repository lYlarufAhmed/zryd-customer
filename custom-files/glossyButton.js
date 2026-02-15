import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

export const CustomButton = ({ title, onPress }) => {
  return (
    <View style={styles.outerContainer}>
      <View style={styles.buttonContainer}>
        {/* Simulating the ::before pseudo-element */}
        <View style={styles.beforeElement} />
        <TouchableOpacity style={styles.button} onPress={onPress}>
          <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    backgroundColor: '#000',
    borderRadius: 50,
    width: '100%',
    // paddingVertical: 5,
  },
  buttonContainer: {
    position: 'relative',
    width: '100%',
    height: 38,
    borderRadius: 50,
    backgroundColor: 'transparent',
  },
  button: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    paddingVertical: 2,
    background:
      'linear-gradient(#FFFFFF99, #FFFFFF00 50%, #0000004d 50%, #FFFFFF33)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 6,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  beforeElement: {
    position: 'absolute',
    left: 15,
    right: 15,
    top: 5,
    height: 15,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    transform: [{ scale: 1.05 }],
    opacity: 0.9,
  },
});
