/**
 * UnreadBadge — Circular badge showing unread message count.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useChatTheme } from '../ChatProvider';

interface UnreadBadgeProps {
  count: number;
}

export function UnreadBadge({ count }: UnreadBadgeProps) {
  const theme = useChatTheme();
  if (count <= 0) return null;

  const displayCount = count > 99 ? '99+' : String(count);
  const isWide = displayCount.length > 1;

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: theme.list.unreadBadge,
          minWidth: 22,
          height: 22,
          borderRadius: 11,
          paddingHorizontal: isWide ? 6 : 0,
        },
      ]}
    >
      <Text style={[styles.text, { color: theme.list.unreadBadgeText }]}>
        {displayCount}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
