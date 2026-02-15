import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const CountdownTimer = ({ startTime, duration, theme }) => {
  duration = duration * 60;

  const calculateRemainingTime = () => {
    const now = new Date();
    const start = new Date(startTime);
    const end = new Date(start.getTime() + duration * 1000);
    // if (now >= end) {
    //   return { hours: 0, minutes: 0, seconds: 0 };
    // }

    const diff = end - now;
    const remainingTime = Math.abs(diff);
    const hours = Math.floor(remainingTime / (1000 * 60 * 60));
    const minutes = Math.floor(
      (remainingTime % (1000 * 60 * 60)) / (1000 * 60)
    );
    const seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);

    return { hours, minutes, seconds, isLate: diff < 0 };
  };

  const [time, setTime] = useState(calculateRemainingTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(calculateRemainingTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = value => {
    return value.toString().padStart(2, '0');
  };

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.time,
          {
            color:
              new Date() >=
              new Date(new Date(startTime).getTime() + duration * 1000)
                ? theme?.colors['Error'] || 'red'
                : 'white',
          },
        ]}
      >
        {`${time.isLate ? '-' : ''}${formatTime(time.hours)}:${formatTime(
          time.minutes
        )}:${formatTime(time.seconds)}`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#12142CFF',
    paddingTop: 8,
    paddingBottom: 8,
  },
  time: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 24,
  },
});

// export default CountdownTimer;
