/**
 * ChatHeader — WhatsApp-style conversation header.
 *
 * Features:
 * - Back button
 * - Avatar with online presence
 * - Title + subtitle (online/typing/last seen)
 * - Press to view profile
 */
import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import type { ChatUser } from '../../types';
import { useChatTheme } from '../ChatProvider';
import { Avatar } from '../common/Avatar';
import { formatLastSeen } from '../../utils/formatTime';

interface ChatHeaderProps {
  participant: ChatUser;
  isTyping?: boolean;
  onBackPress?: () => void;
  onProfilePress?: () => void;
}

export function ChatHeader({
  participant,
  isTyping = false,
  onBackPress,
  onProfilePress,
}: ChatHeaderProps) {
  const theme = useChatTheme();

  const getSubtitle = () => {
    if (isTyping) return 'typing...';
    if (participant.isOnline) return 'online';
    if (participant.lastSeenAt) return formatLastSeen(participant.lastSeenAt);
    return '';
  };

  const subtitle = getSubtitle();
  const isTypingStyle = isTyping ? { color: theme.header.typingText } : {};

  return (
    <View style={[styles.container, { backgroundColor: theme.header.background, borderBottomColor: theme.header.borderBottom }]}>
      {/* Back button */}
      {onBackPress && (
        <Pressable
          onPress={onBackPress}
          style={({ pressed }: { pressed: boolean }) => [styles.backButton, pressed && { opacity: 0.6 }]}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={[styles.backIcon, { color: theme.header.backIcon }]}>{'\u2190'}</Text>
        </Pressable>
      )}

      {/* Avatar + Info */}
      <Pressable
        onPress={onProfilePress}
        style={styles.profileSection}
        accessibilityRole="button"
        accessibilityLabel={`${participant.name}'s profile`}
      >
        <Avatar
          imageUrl={participant.avatarUrl}
          name={participant.name}
          size={theme.header.avatarSize}
          isOnline={participant.isOnline}
          showPresence
        />
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: theme.header.title }]} numberOfLines={1}>
            {participant.name}
          </Text>
          {subtitle ? (
            <Text
              style={[styles.subtitle, { color: theme.header.subtitle }, isTypingStyle]}
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    ...Platform.select({
      ios: {
        paddingTop: 50, // Safe area
      },
      web: {
        paddingTop: 10,
      },
    }),
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 24,
    fontWeight: '300',
  },
  profileSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 1,
  },
});
