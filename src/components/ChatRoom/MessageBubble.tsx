/**
 * MessageBubble — WhatsApp/iMessage-quality message bubble.
 *
 * Features:
 * - Sent (right) and received (left) alignment
 * - Bubble tail on last message in group (iMessage-style)
 * - Grouped messages with tight spacing
 * - Rich text with tappable links
 * - Inline timestamp + read status
 * - Reply preview with colored bar
 * - Image messages with rounded corners
 * - System messages centered
 * - Long-press handler for context menu
 * - Failed message retry affordance
 * - Smooth entrance animation
 */
import React, { useCallback, useMemo, useRef, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  Image,
  Linking,
  Animated,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import type { ChatMessage, SenderAlignment } from '../../types';
import { useChatTheme, useChatCallbacks, useCurrentUser } from '../ChatProvider';
import { formatMessageTime } from '../../utils/formatTime';
import { parseTextWithLinks } from '../../utils/linkDetector';
import { MessageStatus } from './MessageStatus';

interface MessageBubbleProps {
  message: ChatMessage;
  alignment: SenderAlignment;
  isFirstInGroup: boolean;
  isLastInGroup: boolean;
  showAvatar: boolean;
  showTimestamp?: boolean;
  animateEntrance?: boolean;
}

export function MessageBubble({
  message,
  alignment,
  isFirstInGroup,
  isLastInGroup,
  showAvatar,
  showTimestamp = true,
  animateEntrance = false,
}: MessageBubbleProps) {
  const theme = useChatTheme();
  const callbacks = useChatCallbacks();
  const currentUser = useCurrentUser();
  const { width: screenWidth } = useWindowDimensions();

  const isSent = alignment === 'right';
  const bubbleTheme = isSent ? theme.bubble.sent : theme.bubble.received;
  const maxWidth = screenWidth * (theme.bubble.maxWidthPercent / 100);

  // Entrance animation
  const fadeAnim = useRef(new Animated.Value(animateEntrance ? 0 : 1)).current;
  const slideAnim = useRef(new Animated.Value(animateEntrance ? (isSent ? 20 : -20) : 0)).current;

  useEffect(() => {
    if (animateEntrance) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: theme.animation.duration.normal,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          damping: theme.animation.spring.damping,
          stiffness: theme.animation.spring.stiffness,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [animateEntrance]);

  // System messages
  if (message.messageType === 'system') {
    return (
      <View style={styles.systemContainer}>
        <View style={[styles.systemBubble, { backgroundColor: theme.system.background, borderRadius: theme.system.borderRadius }]}>
          <Text style={[styles.systemText, { color: theme.system.text, fontSize: theme.system.fontSize }]}>
            {message.content}
          </Text>
        </View>
      </View>
    );
  }

  const handleLongPress = useCallback(() => {
    callbacks.onLongPressMessage?.(message);
  }, [message, callbacks]);

  const handleRetry = useCallback(() => {
    callbacks.onRetryMessage?.(message);
  }, [message, callbacks]);

  const handleLinkPress = useCallback((url: string) => {
    if (callbacks.onPressLink) {
      callbacks.onPressLink(url);
    } else {
      Linking.openURL(url).catch(() => {});
    }
  }, [callbacks]);

  const handleImagePress = useCallback(() => {
    if (message.attachmentUrl) {
      callbacks.onPressImage?.(message.attachmentUrl);
    }
  }, [message, callbacks]);

  // Build border radius based on position in group
  const borderRadius = useMemo(() => {
    const r = theme.bubble.borderRadius;
    const small = r * 0.3;
    if (isSent) {
      return {
        borderTopLeftRadius: r,
        borderTopRightRadius: isFirstInGroup ? r : small,
        borderBottomLeftRadius: r,
        borderBottomRightRadius: isLastInGroup ? r : small,
      };
    }
    return {
      borderTopLeftRadius: isFirstInGroup ? r : small,
      borderTopRightRadius: r,
      borderBottomLeftRadius: isLastInGroup ? r : small,
      borderBottomRightRadius: r,
    };
  }, [isSent, isFirstInGroup, isLastInGroup, theme.bubble.borderRadius]);

  // Render message content (text with links)
  const renderContent = () => {
    if (message.messageType === 'image' && message.attachmentUrl) {
      return (
        <Pressable onPress={handleImagePress}>
          <Image
            source={{ uri: message.attachmentUrl }}
            style={[styles.imageMessage, { borderRadius: theme.bubble.borderRadius - 4 }]}
            resizeMode="cover"
          />
          {message.content ? (
            <Text style={[styles.messageText, { color: bubbleTheme.text, fontSize: theme.bubble.fontSize }]}>
              {message.content}
            </Text>
          ) : null}
        </Pressable>
      );
    }

    const segments = parseTextWithLinks(message.content);
    return (
      <Text style={[styles.messageText, { color: bubbleTheme.text, fontSize: theme.bubble.fontSize }]}>
        {segments.map((seg, i) =>
          seg.type === 'link' ? (
            <Text
              key={i}
              style={{ color: bubbleTheme.linkText, textDecorationLine: 'underline' }}
              onPress={() => handleLinkPress(seg.content)}
            >
              {seg.content}
            </Text>
          ) : (
            <Text key={i}>{seg.content}</Text>
          ),
        )}
      </Text>
    );
  };

  // Render reply preview
  const renderReply = () => {
    if (!message.replyTo) return null;
    return (
      <View style={[styles.replyContainer, { backgroundColor: bubbleTheme.replyBackground }]}>
        <View style={[styles.replyBar, { backgroundColor: bubbleTheme.replyBar }]} />
        <View style={styles.replyContent}>
          <Text style={[styles.replyName, { color: bubbleTheme.replyBar }]} numberOfLines={1}>
            {message.replyTo.senderName}
          </Text>
          <Text style={[styles.replyText, { color: bubbleTheme.replyText }]} numberOfLines={2}>
            {message.replyTo.messageType === 'image' ? '\uD83D\uDCF7 Photo' : message.replyTo.content}
          </Text>
        </View>
      </View>
    );
  };

  // Render timestamp + status inline
  const renderTimestamp = () => {
    if (!showTimestamp) return null;
    return (
      <View style={styles.timestampRow}>
        <Text
          style={[
            styles.timestamp,
            {
              color: bubbleTheme.timestamp,
              fontSize: theme.bubble.timestampFontSize,
            },
          ]}
        >
          {formatMessageTime(message.createdAt)}
        </Text>
        {isSent && (
          <View style={styles.statusIcon}>
            <MessageStatus status={message.status} />
          </View>
        )}
      </View>
    );
  };

  const bubbleStyle = [
    styles.bubble,
    {
      backgroundColor: bubbleTheme.background,
      maxWidth,
      ...borderRadius,
    },
  ];

  const rowStyle = [
    styles.row,
    {
      justifyContent: isSent ? 'flex-end' as const : 'flex-start' as const,
      marginBottom: isLastInGroup ? theme.bubble.ungroupSpacing : theme.bubble.groupSpacing,
      paddingLeft: isSent ? 48 : 8,
      paddingRight: isSent ? 8 : 48,
    },
  ];

  // Failed message overlay
  const isFailed = message.status === 'failed';

  return (
    <Animated.View
      style={[
        rowStyle,
        { opacity: fadeAnim, transform: [{ translateX: slideAnim }] },
      ]}
    >
      <Pressable
        onLongPress={handleLongPress}
        onPress={isFailed ? handleRetry : undefined}
        style={({ pressed }: { pressed: boolean }) => [
          bubbleStyle,
          pressed && { opacity: 0.85 },
          isFailed && styles.failedBubble,
        ]}
        accessibilityRole="text"
        accessibilityLabel={`${isSent ? 'You' : message.senderName || 'User'}: ${message.content}`}
      >
        {renderReply()}
        {renderContent()}
        {renderTimestamp()}
        {isFailed && (
          <Text style={[styles.retryHint, { color: theme.colors.error }]}>
            Tap to retry
          </Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  bubble: {
    paddingHorizontal: 10,
    paddingTop: 6,
    paddingBottom: 6,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 1,
    shadowOffset: { width: 0, height: 1 },
  },
  messageText: {
    lineHeight: 21,
    letterSpacing: 0.1,
  },
  timestampRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 2,
    gap: 3,
  },
  timestamp: {
    letterSpacing: 0.1,
  },
  statusIcon: {
    marginLeft: 2,
  },
  replyContainer: {
    flexDirection: 'row',
    borderRadius: 6,
    marginBottom: 4,
    overflow: 'hidden',
  },
  replyBar: {
    width: 3,
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
  },
  replyContent: {
    flex: 1,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  replyName: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 1,
  },
  replyText: {
    fontSize: 13,
    lineHeight: 17,
  },
  imageMessage: {
    width: 220,
    height: 180,
    marginBottom: 4,
  },
  systemContainer: {
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 40,
  },
  systemBubble: {
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  systemText: {
    fontStyle: 'italic',
    textAlign: 'center',
    letterSpacing: 0.1,
  },
  failedBubble: {
    opacity: 0.7,
    borderWidth: 1,
    borderColor: '#DC3545',
    borderStyle: 'dashed',
  },
  retryHint: {
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 2,
  },
});
