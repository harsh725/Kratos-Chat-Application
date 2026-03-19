/**
 * UnreadSeparator — "New Messages" divider between read and unread messages.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useChatTheme } from '../ChatProvider';

export function UnreadSeparator() {
  const theme = useChatTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.line, { backgroundColor: theme.colors.primary }]} />
      <View style={[styles.badge, { backgroundColor: theme.colors.primary }]}>
        <Text style={[styles.text, { color: '#FFFFFF' }]}>
          New Messages
        </Text>
      </View>
      <View style={[styles.line, { backgroundColor: theme.colors.primary }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  line: {
    flex: 1,
    height: 1,
    opacity: 0.3,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginHorizontal: 8,
  },
  text: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
});
