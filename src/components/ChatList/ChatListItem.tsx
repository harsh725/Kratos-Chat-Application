/**
 * ChatListItem — WhatsApp-style conversation list item.
 *
 * Features:
 * - Avatar with online presence dot
 * - Title (bold when unread)
 * - Last message preview with sender prefix
 * - Relative timestamp
 * - Unread count badge
 * - Pin and mute icons
 * - Press and long-press handlers
 * - Smooth press feedback
 */
import React, { useCallback } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import type { ChatRoom } from '../../types';
import { useChatTheme, useChatCallbacks } from '../ChatProvider';
import { Avatar } from '../common/Avatar';
import { UnreadBadge } from './UnreadBadge';
import { formatListTime } from '../../utils/formatTime';
import { truncate } from '../../utils/formatTime';

interface ChatListItemProps {
  room: ChatRoom;
  currentUserId: string;
  onPress?: (room: ChatRoom) => void;
  onLongPress?: (room: ChatRoom) => void;
}

export function ChatListItem({ room, currentUserId, onPress, onLongPress }: ChatListItemProps) {
  const theme = useChatTheme();
  const callbacks = useChatCallbacks();
  const hasUnread = room.unreadCount > 0;

  const handlePress = useCallback(() => {
    if (onPress) {
      onPress(room);
    } else {
      callbacks.onPressRoom?.(room);
    }
  }, [room, onPress, callbacks]);

  const handleLongPress = useCallback(() => {
    onLongPress?.(room);
  }, [room, onLongPress]);

  // Build last message preview
  const getPreview = () => {
    if (!room.lastMessage) return 'No messages yet';

    const prefix =
      room.lastMessage.senderId === currentUserId
        ? 'You: '
        : room.lastMessage.senderName
          ? `${room.lastMessage.senderName}: `
          : '';

    const content =
      room.lastMessage.messageType === 'image'
        ? '\uD83D\uDCF7 Photo'
        : room.lastMessage.messageType === 'file'
          ? '\uD83D\uDCCE File'
          : room.lastMessage.content;

    return prefix + truncate(content, 50);
  };

  const timestamp = room.lastMessage?.createdAt
    ? formatListTime(room.lastMessage.createdAt)
    : formatListTime(room.createdAt);

  return (
    <Pressable
      onPress={handlePress}
      onLongPress={handleLongPress}
      style={({ pressed }: { pressed: boolean }) => [
        styles.container,
        {
          backgroundColor: pressed
            ? theme.list.itemPressedBackground
            : theme.list.itemBackground,
          paddingVertical: theme.list.itemPadding,
          paddingHorizontal: theme.list.itemPadding,
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Chat with ${room.title}, ${hasUnread ? `${room.unreadCount} unread` : 'no unread'}`}
    >
      {/* Avatar */}
      <Avatar
        imageUrl={room.avatarUrl}
        name={room.title}
        size={theme.list.avatarSize}
        isOnline={room.isOnline}
        showPresence
      />

      {/* Content */}
      <View style={styles.content}>
        {/* Title row */}
        <View style={styles.titleRow}>
          <Text
            style={[
              styles.title,
              {
                color: hasUnread ? theme.list.unreadTitle : theme.list.title,
                fontWeight: hasUnread ? '700' : '500',
              },
            ]}
            numberOfLines={1}
          >
            {room.title}
          </Text>
          <Text
            style={[
              styles.timestamp,
              {
                color: hasUnread ? theme.list.unreadBadge : theme.list.timestamp,
                fontWeight: hasUnread ? '600' : '400',
              },
            ]}
          >
            {timestamp}
          </Text>
        </View>

        {/* Preview row */}
        <View style={styles.previewRow}>
          <Text
            style={[styles.preview, { color: theme.list.subtitle }]}
            numberOfLines={2}
          >
            {getPreview()}
          </Text>

          <View style={styles.badges}>
            {room.isMuted && (
              <Text style={[styles.muteIcon, { color: theme.list.muteIcon }]}>{'\uD83D\uDD07'}</Text>
            )}
            {room.isPinned && (
              <Text style={[styles.pinIcon, { color: theme.list.pinIcon }]}>{'\uD83D\uDCCC'}</Text>
            )}
            <UnreadBadge count={room.unreadCount} />
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 3,
  },
  title: {
    fontSize: 16,
    flex: 1,
    marginRight: 8,
    letterSpacing: 0.1,
  },
  timestamp: {
    fontSize: 12,
  },
  previewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  preview: {
    fontSize: 14,
    flex: 1,
    marginRight: 8,
    lineHeight: 19,
  },
  badges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  muteIcon: {
    fontSize: 14,
  },
  pinIcon: {
    fontSize: 14,
  },
});
