/**
 * MessageStatus — WhatsApp-style checkmarks (sent, delivered, read).
 *
 * Renders:
 * - Clock icon (sending)
 * - Single check (sent)
 * - Double check gray (delivered)
 * - Double check blue (read)
 * - Red exclamation (failed)
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { MessageStatus as Status } from '../../types';
import { useChatTheme } from '../ChatProvider';

interface MessageStatusProps {
  status: Status;
}

export function MessageStatus({ status }: MessageStatusProps) {
  const theme = useChatTheme();
  const size = theme.bubble.statusIconSize;

  switch (status) {
    case 'sending':
      return (
        <View style={[styles.container, { width: size, height: size }]}>
          <Text style={[styles.icon, { fontSize: size - 2, color: theme.bubble.sent.timestamp }]}>
            {'\u23F0'}
          </Text>
        </View>
      );

    case 'sent':
      return (
        <View style={[styles.container, { width: size, height: size }]}>
          <Text style={[styles.checkmark, { fontSize: size, color: theme.bubble.sent.timestamp }]}>
            {'\u2713'}
          </Text>
        </View>
      );

    case 'delivered':
      return (
        <View style={[styles.doubleCheckContainer, { height: size }]}>
          <Text style={[styles.checkmark, { fontSize: size, color: theme.bubble.sent.timestamp }]}>
            {'\u2713\u2713'}
          </Text>
        </View>
      );

    case 'read':
      return (
        <View style={[styles.doubleCheckContainer, { height: size }]}>
          <Text style={[styles.checkmark, { fontSize: size, color: theme.colors.primary }]}>
            {'\u2713\u2713'}
          </Text>
        </View>
      );

    case 'failed':
      return (
        <View style={[styles.container, { width: size, height: size }]}>
          <Text style={[styles.icon, { fontSize: size, color: theme.colors.error }]}>
            {'\u26A0'}
          </Text>
        </View>
      );

    default:
      return null;
  }
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  doubleCheckContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    lineHeight: 16,
    letterSpacing: -3,
  },
  icon: {
    lineHeight: 16,
  },
});
