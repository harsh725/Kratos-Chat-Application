/**
 * TypingIndicator — Animated bouncing dots (WhatsApp-style).
 *
 * Renders as a small bubble aligned left with three dots
 * that bounce in sequence. Shows the typing user's name.
 */
import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { useChatTheme } from '../ChatProvider';

interface TypingIndicatorProps {
  userName?: string;
  visible: boolean;
}

export function TypingIndicator({ userName, visible }: TypingIndicatorProps) {
  const theme = useChatTheme();
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;
  const containerOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Fade in
      Animated.timing(containerOpacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();

      // Bouncing dots animation
      const createBounce = (dot: Animated.Value, delay: number) =>
        Animated.loop(
          Animated.sequence([
            Animated.delay(delay),
            Animated.timing(dot, {
              toValue: -6,
              duration: 300,
              useNativeDriver: true,
            }),
            Animated.timing(dot, {
              toValue: 0,
              duration: 300,
              useNativeDriver: true,
            }),
          ]),
        );

      const anim1 = createBounce(dot1, 0);
      const anim2 = createBounce(dot2, 150);
      const anim3 = createBounce(dot3, 300);

      anim1.start();
      anim2.start();
      anim3.start();

      return () => {
        anim1.stop();
        anim2.stop();
        anim3.stop();
      };
    } else {
      // Fade out
      Animated.timing(containerOpacity, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  if (!visible) return null;

  const dotStyle = {
    width: theme.typing.dotSize,
    height: theme.typing.dotSize,
    borderRadius: theme.typing.dotSize / 2,
    backgroundColor: theme.typing.dotColor,
  };

  return (
    <Animated.View style={[styles.container, { opacity: containerOpacity }]}>
      <View
        style={[
          styles.bubble,
          {
            backgroundColor: theme.typing.backgroundColor,
            borderRadius: theme.bubble.borderRadius,
          },
        ]}
      >
        <View style={styles.dotsRow}>
          <Animated.View style={[dotStyle, { transform: [{ translateY: dot1 }] }]} />
          <Animated.View style={[dotStyle, { transform: [{ translateY: dot2 }] }]} />
          <Animated.View style={[dotStyle, { transform: [{ translateY: dot3 }] }]} />
        </View>
      </View>
      {userName && (
        <Text style={[styles.label, { color: theme.typing.textColor, fontSize: theme.typing.fontSize }]}>
          {userName} is typing
        </Text>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    gap: 8,
  },
  bubble: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 1,
    shadowOffset: { width: 0, height: 1 },
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  label: {
    fontStyle: 'italic',
  },
});
