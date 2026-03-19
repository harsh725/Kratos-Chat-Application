/**
 * ChatListView — Complete conversation list screen.
 *
 * Features:
 * - Sorted room list (newest message first)
 * - Search/filter header (optional)
 * - Empty inbox state
 * - Connection status banner
 * - Pull-to-refresh
 * - Separator between items
 */
import React, { useCallback, useMemo } from 'react';
import {
  FlatList,
  View,
  Text,
  RefreshControl,
  Pressable,
  StyleSheet,
  type ListRenderItemInfo,
} from 'react-native';
import type { ChatRoom, ConnectionStatus } from '../../types';
import { useChatTheme, useCurrentUser } from '../ChatProvider';
import { ChatListItem } from './ChatListItem';

interface ChatListViewProps {
  rooms: ChatRoom[];
  connectionStatus?: ConnectionStatus;
  isRefreshing?: boolean;
  onRefresh?: () => void;
  onPressRoom?: (room: ChatRoom) => void;
  onLongPressRoom?: (room: ChatRoom) => void;
  emptyTitle?: string;
  emptySubtitle?: string;
  emptyActionLabel?: string;
  onEmptyAction?: () => void;
  headerComponent?: React.ReactNode;
}

export function ChatListView({
  rooms,
  connectionStatus = 'connected',
  isRefreshing = false,
  onRefresh,
  onPressRoom,
  onLongPressRoom,
  emptyTitle = 'Your Inbox is Empty',
  emptySubtitle = 'Start a conversation to see it here',
  emptyActionLabel,
  onEmptyAction,
  headerComponent,
}: ChatListViewProps) {
  const theme = useChatTheme();
  const currentUser = useCurrentUser();

  // Sort rooms by most recent activity
  const sortedRooms = useMemo(
    () =>
      [...rooms].sort((a, b) => {
        // Pinned first
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        // Then by last message time
        const aTime = a.lastMessage?.createdAt ?? a.updatedAt;
        const bTime = b.lastMessage?.createdAt ?? b.updatedAt;
        return new Date(bTime).getTime() - new Date(aTime).getTime();
      }),
    [rooms],
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<ChatRoom>) => (
      <ChatListItem
        room={item}
        currentUserId={currentUser.id}
        onPress={onPressRoom}
        onLongPress={onLongPressRoom}
      />
    ),
    [currentUser.id, onPressRoom, onLongPressRoom],
  );

  const renderSeparator = useCallback(
    () => (
      <View
        style={[
          styles.separator,
          {
            backgroundColor: theme.list.separator,
            marginLeft: theme.list.avatarSize + theme.list.itemPadding + 12,
          },
        ]}
      />
    ),
    [theme],
  );

  const renderEmpty = useCallback(
    () => (
      <View style={styles.emptyContainer}>
        <Text style={[styles.emptyIcon, { color: theme.emptyState.icon }]}>{'\uD83D\uDCE8'}</Text>
        <Text style={[styles.emptyTitle, { color: theme.emptyState.title }]}>
          {emptyTitle}
        </Text>
        <Text style={[styles.emptySubtitle, { color: theme.emptyState.subtitle }]}>
          {emptySubtitle}
        </Text>
        {emptyActionLabel && onEmptyAction && (
          <Pressable
            onPress={onEmptyAction}
            style={({ pressed }: { pressed: boolean }) => [
              styles.emptyAction,
              {
                backgroundColor: theme.emptyState.actionButton,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
            accessibilityRole="button"
          >
            <Text style={[styles.emptyActionText, { color: theme.emptyState.actionButtonText }]}>
              {emptyActionLabel}
            </Text>
          </Pressable>
        )}
      </View>
    ),
    [theme, emptyTitle, emptySubtitle, emptyActionLabel, onEmptyAction],
  );

  const renderConnectionBanner = () => {
    if (connectionStatus === 'connected') return null;

    const labels: Record<ConnectionStatus, string> = {
      connecting: 'Connecting...',
      reconnecting: 'Reconnecting...',
      disconnected: 'Waiting for network...',
      connected: '',
    };

    const colors: Record<ConnectionStatus, string> = {
      connecting: theme.colors.warning,
      reconnecting: theme.colors.warning,
      disconnected: theme.colors.error,
      connected: 'transparent',
    };

    return (
      <View style={[styles.connectionBanner, { backgroundColor: colors[connectionStatus] }]}>
        <Text style={styles.connectionText}>{labels[connectionStatus]}</Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.list.background }]}>
      {renderConnectionBanner()}
      {headerComponent}
      <FlatList
        data={sortedRooms}
        renderItem={renderItem}
        keyExtractor={(item: ChatRoom) => item.id}
        ItemSeparatorComponent={renderSeparator}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={rooms.length === 0 ? styles.emptyListContent : undefined}
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={theme.colors.primary}
              colors={[theme.colors.primary]}
            />
          ) : undefined
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyListContent: {
    flex: 1,
  },
  emptyIcon: {
    fontSize: 56,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  emptyAction: {
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 24,
  },
  emptyActionText: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  connectionBanner: {
    paddingVertical: 6,
    alignItems: 'center',
  },
  connectionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});
