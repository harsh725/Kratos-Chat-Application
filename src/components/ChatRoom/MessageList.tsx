/**
 * MessageList — Inverted FlatList rendering grouped messages.
 *
 * Features:
 * - Inverted scroll (newest at bottom)
 * - Date separators
 * - Message grouping (same sender, tight spacing)
 * - Unread separator
 * - Load more on scroll to top
 * - ScrollToBottom FAB
 * - Typing indicator at bottom
 * - Empty state
 * - Smooth scroll behavior
 */
import React, { useCallback, useRef, useState, useMemo } from 'react';
import {
  FlatList,
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  type ListRenderItemInfo,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
} from 'react-native';
import type { ChatMessage, ChatSection, PaginationState } from '../../types';
import { useChatTheme, useCurrentUser } from '../ChatProvider';
import { groupMessages } from '../../utils/groupMessages';
import { MessageBubble } from './MessageBubble';
import { DateSeparator } from './DateSeparator';
import { UnreadSeparator } from './UnreadSeparator';
import { TypingIndicator } from './TypingIndicator';
import { ScrollToBottom } from './ScrollToBottom';

interface MessageListProps {
  messages: ChatMessage[];
  typingUserName?: string;
  isTyping?: boolean;
  pagination?: PaginationState;
  onLoadMore?: () => void;
  firstUnreadId?: string;
  emptyTitle?: string;
  emptySubtitle?: string;
}

const SCROLL_THRESHOLD = 200;

export function MessageList({
  messages,
  typingUserName,
  isTyping = false,
  pagination,
  onLoadMore,
  firstUnreadId,
  emptyTitle = 'No messages yet',
  emptySubtitle = 'Send a message to start the conversation',
}: MessageListProps) {
  const theme = useChatTheme();
  const currentUser = useCurrentUser();
  const flatListRef = useRef<FlatList>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [newMessageCount, setNewMessageCount] = useState(0);

  // Group messages into sections (memoized)
  const sections = useMemo(
    () => groupMessages(messages, currentUser.id, firstUnreadId),
    [messages, currentUser.id, firstUnreadId],
  );

  // Reverse for inverted FlatList (newest first)
  const invertedSections = useMemo(() => [...sections].reverse(), [sections]);

  const handleScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetY = e.nativeEvent.contentOffset.y;
      const shouldShow = offsetY > SCROLL_THRESHOLD;
      setShowScrollButton(shouldShow);
      if (!shouldShow) {
        setNewMessageCount(0);
      }
    },
    [],
  );

  const handleScrollToBottom = useCallback(() => {
    flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
    setNewMessageCount(0);
  }, []);

  const handleEndReached = useCallback(() => {
    if (pagination?.hasMore && !pagination?.isLoadingMore) {
      onLoadMore?.();
    }
  }, [pagination, onLoadMore]);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<ChatSection>) => {
      switch (item.type) {
        case 'date':
          return <DateSeparator label={item.label} />;

        case 'unread':
          return <UnreadSeparator />;

        case 'message': {
          const { group } = item;

          // System message
          if (group.messages.length === 1 && group.messages[0].messageType === 'system') {
            return (
              <MessageBubble
                message={group.messages[0]}
                alignment="left"
                isFirstInGroup
                isLastInGroup
                showAvatar={false}
              />
            );
          }

          return (
            <View>
              {group.messages.map((msg: ChatMessage, idx: number) => (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  alignment={group.alignment}
                  isFirstInGroup={idx === 0}
                  isLastInGroup={idx === group.messages.length - 1}
                  showAvatar={group.showAvatar && idx === group.messages.length - 1}
                  showTimestamp={idx === group.messages.length - 1}
                />
              ))}
            </View>
          );
        }

        default:
          return null;
      }
    },
    [],
  );

  const keyExtractor = useCallback((item: ChatSection, index: number) => {
    switch (item.type) {
      case 'date':
        return `date-${item.date}`;
      case 'unread':
        return 'unread-separator';
      case 'message':
        return `group-${item.group.messages[0]?.id ?? index}`;
      default:
        return `item-${index}`;
    }
  }, []);

  const renderEmpty = useCallback(
    () => (
      <View style={styles.emptyContainer}>
        <Text style={[styles.emptyIcon, { color: theme.emptyState.icon }]}>{'\uD83D\uDCAC'}</Text>
        <Text style={[styles.emptyTitle, { color: theme.emptyState.title }]}>
          {emptyTitle}
        </Text>
        <Text style={[styles.emptySubtitle, { color: theme.emptyState.subtitle }]}>
          {emptySubtitle}
        </Text>
      </View>
    ),
    [theme, emptyTitle, emptySubtitle],
  );

  const renderFooter = useCallback(() => {
    // In inverted list, footer = top of chat
    if (pagination?.isLoadingMore) {
      return (
        <View style={styles.loadingMore}>
          <ActivityIndicator size="small" color={theme.colors.primary} />
        </View>
      );
    }
    return null;
  }, [pagination?.isLoadingMore, theme.colors.primary]);

  const renderHeader = useCallback(() => {
    // In inverted list, header = bottom of chat
    return (
      <TypingIndicator
        userName={typingUserName}
        visible={isTyping}
      />
    );
  }, [isTyping, typingUserName]);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        ref={flatListRef}
        data={invertedSections}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        inverted
        onScroll={handleScroll}
        scrollEventThrottle={16}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.3}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={renderFooter}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={[
          styles.contentContainer,
          messages.length === 0 && styles.emptyContentContainer,
        ]}
        showsVerticalScrollIndicator={false}
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
        maintainVisibleContentPosition={{
          minIndexForVisible: 0,
        }}
        maxToRenderPerBatch={15}
        windowSize={11}
        initialNumToRender={20}
      />

      <ScrollToBottom
        visible={showScrollButton}
        unreadCount={newMessageCount}
        onPress={handleScrollToBottom}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingVertical: 8,
  },
  emptyContentContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    // Inverted list: "center" renders upside-down, so use transform
    transform: [{ scaleY: -1 }],
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  loadingMore: {
    paddingVertical: 16,
    alignItems: 'center',
  },
});
