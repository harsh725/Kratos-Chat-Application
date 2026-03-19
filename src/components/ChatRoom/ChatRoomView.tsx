/**
 * ChatRoomView — Complete chat room screen component.
 *
 * Combines ChatHeader + MessageList + MessageInput into a single,
 * ready-to-use chat room. This is the main component consumers use.
 *
 * Usage:
 * ```tsx
 * <ChatProvider currentUser={me} callbacks={handlers}>
 *   <ChatRoomView
 *     messages={messages}
 *     participant={otherUser}
 *     onBackPress={() => navigation.goBack()}
 *   />
 * </ChatProvider>
 * ```
 */
import React, { useState, useCallback } from 'react';
import {
  View,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import type { ChatMessage, ChatUser, ReplyReference, PaginationState } from '../../types';
import { useChatTheme, useChatCallbacks } from '../ChatProvider';
import { ChatHeader } from './ChatHeader';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';

interface ChatRoomViewProps {
  /** The room ID */
  roomId: string;
  /** Messages to display (chronological, oldest first) */
  messages: ChatMessage[];
  /** The other participant */
  participant: ChatUser;
  /** Is the other user typing? */
  isTyping?: boolean;
  /** Pagination state for load-more */
  pagination?: PaginationState;
  /** Called when user scrolls to top (load more) */
  onLoadMore?: () => void;
  /** Called when back button is pressed */
  onBackPress?: () => void;
  /** Called when participant profile is tapped */
  onProfilePress?: () => void;
  /** Custom placeholder text */
  placeholder?: string;
  /** Disable input (e.g., blocked user) */
  inputDisabled?: boolean;
  /** ID of first unread message (for separator) */
  firstUnreadId?: string;
  /** Custom empty state text */
  emptyTitle?: string;
  emptySubtitle?: string;
  /** Optional header component (rendered below ChatHeader) */
  headerComponent?: React.ReactNode;
}

export function ChatRoomView({
  roomId,
  messages,
  participant,
  isTyping = false,
  pagination,
  onLoadMore,
  onBackPress,
  onProfilePress,
  placeholder,
  inputDisabled = false,
  firstUnreadId,
  emptyTitle,
  emptySubtitle,
  headerComponent,
}: ChatRoomViewProps) {
  const theme = useChatTheme();
  const callbacks = useChatCallbacks();
  const [replyTo, setReplyTo] = useState<ReplyReference | null>(null);

  const handleSend = useCallback(
    (content: string) => {
      callbacks.onSendMessage(roomId, content, 'text', replyTo ?? undefined);
      setReplyTo(null);
    },
    [roomId, replyTo, callbacks],
  );

  const handleClearReply = useCallback(() => {
    setReplyTo(null);
  }, []);

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <ChatHeader
        participant={participant}
        isTyping={isTyping}
        onBackPress={onBackPress}
        onProfilePress={onProfilePress}
      />

      {headerComponent}

      <MessageList
        messages={messages}
        typingUserName={isTyping ? participant.name : undefined}
        isTyping={isTyping}
        pagination={pagination}
        onLoadMore={onLoadMore}
        firstUnreadId={firstUnreadId}
        emptyTitle={emptyTitle}
        emptySubtitle={emptySubtitle}
      />

      <MessageInput
        roomId={roomId}
        replyTo={replyTo}
        onClearReply={handleClearReply}
        onSend={handleSend}
        placeholder={placeholder}
        disabled={inputDisabled}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
