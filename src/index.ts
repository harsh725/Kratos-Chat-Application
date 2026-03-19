/**
 * @kratos/chat — World-class chat UI components for React Native
 *
 * A complete, themeable, generic chat SDK inspired by WhatsApp, Telegram, and iMessage.
 * Works with any backend — just pass your data and callbacks.
 * No app-specific dependencies. Use in any React Native project.
 *
 * Quick start:
 * ```tsx
 * import {
 *   ChatProvider,
 *   ChatRoomView,
 *   ChatListView,
 *   defaultTheme,
 * } from '@kratos/chat';
 *
 * <ChatProvider currentUser={me} callbacks={handlers} theme={defaultTheme}>
 *   <ChatListView rooms={rooms} onPressRoom={handleOpen} />
 * </ChatProvider>
 * ```
 */

// ─── Provider ────────────────────────────────
export { ChatProvider, useChatContext, useChatTheme, useCurrentUser, useChatCallbacks } from './components/ChatProvider';

// ─── ChatRoom Components ─────────────────────
export { ChatRoomView } from './components/ChatRoom/ChatRoomView';
export { ChatHeader } from './components/ChatRoom/ChatHeader';
export { MessageList } from './components/ChatRoom/MessageList';
export { MessageBubble } from './components/ChatRoom/MessageBubble';
export { MessageInput } from './components/ChatRoom/MessageInput';
export { MessageStatus } from './components/ChatRoom/MessageStatus';
export { TypingIndicator } from './components/ChatRoom/TypingIndicator';
export { DateSeparator } from './components/ChatRoom/DateSeparator';
export { UnreadSeparator } from './components/ChatRoom/UnreadSeparator';
export { ScrollToBottom } from './components/ChatRoom/ScrollToBottom';

// ─── ChatList Components ─────────────────────
export { ChatListView } from './components/ChatList/ChatListView';
export { ChatListItem } from './components/ChatList/ChatListItem';
export { UnreadBadge } from './components/ChatList/UnreadBadge';

// ─── Common Components ──────────────────────
export { Avatar } from './components/common/Avatar';
export { TimeLabel } from './components/common/TimeLabel';

// ─── Theme ───────────────────────────────────
export { defaultTheme, darkTheme, luxuryTheme } from './theme';
export type {
  ChatTheme,
  ChatBubbleTheme,
  ChatInputTheme,
  ChatListTheme,
  ChatHeaderTheme,
  TypingIndicatorTheme,
  SystemMessageTheme,
  ScrollToBottomTheme,
  DateSeparatorTheme,
  EmptyStateTheme,
} from './theme';

// ─── Types ───────────────────────────────────
export type {
  ChatMessage,
  ChatRoom,
  ChatUser,
  MessageType,
  MessageStatus as MessageStatusType,
  SenderAlignment,
  ConnectionStatus,
  ReplyReference,
  MessageReaction,
  LastMessagePreview,
  MessageGroup,
  ChatSection,
  DateSection,
  MessageSection,
  UnreadSection,
  ChatCallbacks,
  PaginationState,
  WSEvent,
  WSEventType,
} from './types';

// ─── Utilities ───────────────────────────────
export { groupMessages, formatDateLabel, isSameDay } from './utils/groupMessages';
export { formatMessageTime, formatListTime, formatLastSeen, truncate } from './utils/formatTime';
export { parseTextWithLinks, containsLink, extractFirstLink, formatUrl } from './utils/linkDetector';
