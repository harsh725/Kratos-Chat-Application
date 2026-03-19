/**
 * ScrollToBottom — Floating action button with unread count badge.
 *
 * Appears when user scrolls up from the bottom of the message list.
 * Shows unread count badge when new messages arrive while scrolled up.
 */
import React, { useEffect, useRef } from 'react';
import { Pressable, Text, View, Animated, StyleSheet } from 'react-native';
import { useChatTheme } from '../ChatProvider';

interface ScrollToBottomProps {
  visible: boolean;
  unreadCount?: number;
  onPress: () => void;
}

export function ScrollToBottom({ visible, unreadCount = 0, onPress }: ScrollToBottomProps) {
  const theme = useChatTheme();
  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: visible ? 1 : 0,
      damping: 12,
      stiffness: 180,
      useNativeDriver: true,
    }).start();
  }, [visible]);

  const buttonSize = theme.scrollToBottom.size;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ scale: scaleAnim }],
          opacity: scaleAnim,
        },
      ]}
      pointerEvents={visible ? 'auto' : 'none'}
    >
      <Pressable
        onPress={onPress}
        style={({ pressed }: { pressed: boolean }) => [
          styles.button,
          {
            width: buttonSize,
            height: buttonSize,
            borderRadius: buttonSize / 2,
            backgroundColor: theme.scrollToBottom.background,
            shadowColor: theme.scrollToBottom.shadow,
          },
          pressed && { transform: [{ scale: 0.92 }] },
        ]}
        accessibilityRole="button"
        accessibilityLabel={unreadCount > 0 ? `Scroll to bottom, ${unreadCount} new messages` : 'Scroll to bottom'}
      >
        <Text style={[styles.arrow, { color: theme.scrollToBottom.icon }]}>{'\u2193'}</Text>

        {unreadCount > 0 && (
          <View
            style={[
              styles.badge,
              {
                backgroundColor: theme.scrollToBottom.badgeBackground,
                minWidth: 18,
                height: 18,
                borderRadius: 9,
              },
            ]}
          >
            <Text style={[styles.badgeText, { color: theme.scrollToBottom.badgeText }]}>
              {unreadCount > 99 ? '99+' : unreadCount}
            </Text>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    zIndex: 10,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  arrow: {
    fontSize: 20,
    fontWeight: '700',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
});
