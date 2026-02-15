import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

export const Timer = ({ startTime, duration }) => {
  duration = duration * 60 * 1000;
  const [remainingTime, setRemainingTime] = useState(duration);
  const animation = new Animated.Value(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const timeLeft = duration - (now - startTime);
      setRemainingTime(timeLeft > 0 ? timeLeft : 0);
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime, duration]);

  useEffect(() => {
    Animated.timing(animation, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [remainingTime]);

  const hours = Math.floor((remainingTime / 1000 / 60 / 60) % 24);
  const minutes = Math.floor((remainingTime / 1000 / 60) % 60);
  const seconds = Math.floor((remainingTime / 1000) % 60);

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.timerText, { opacity: animation }]}>
        {`${hours}:${minutes < 10 ? '0' : ''}${minutes}:${
          seconds < 10 ? '0' : ''
        }${seconds}`}
      </Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: 'black',
  },
  timerText: {
    fontSize: 24,
    color: 'white',
  },
});
