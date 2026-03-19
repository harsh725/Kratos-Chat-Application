/**
 * TimeLabel — Formatted time display used in bubbles and list items.
 */
import React from 'react';
import { Text, StyleSheet } from 'react-native';

interface TimeLabelProps {
  time: string;
  color?: string;
  fontSize?: number;
  style?: object;
}

export function TimeLabel({ time, color = '#667781', fontSize = 11, style }: TimeLabelProps) {
  return (
    <Text style={[styles.text, { color, fontSize }, style]} numberOfLines={1}>
      {time}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    letterSpacing: 0.1,
  },
});
