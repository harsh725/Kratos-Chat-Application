/**
 * DateSeparator — Sticky date header between message groups.
 *
 * Renders a centered pill with "Today", "Yesterday", or "Mar 15, 2026".
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useChatTheme } from '../ChatProvider';

interface DateSeparatorProps {
  label: string;
}

export function DateSeparator({ label }: DateSeparatorProps) {
  const theme = useChatTheme();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.pill,
          {
            backgroundColor: theme.dateSeparator.background,
            borderRadius: theme.dateSeparator.borderRadius,
          },
        ]}
      >
        <Text
          style={[
            styles.text,
            {
              color: theme.dateSeparator.text,
              fontSize: theme.dateSeparator.fontSize,
            },
          ]}
        >
          {label}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  text: {
    fontWeight: '500',
    letterSpacing: 0.2,
    textTransform: 'uppercase',
  },
});
