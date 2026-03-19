/**
 * @kratos/chat — Type definitions
 *
 * Generic chat types. No app-specific dependencies.
 * These types define the contract between your backend and the chat UI.
 */

// ─────────────────────────────────────────────
// Message Types
// ─────────────────────────────────────────────

export type MessageType = 'text' | 'image' | 'file' | 'system' | 'audio' | 'video';

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed';

export type SenderAlignment = 'left' | 'right';

export interface ChatMessage {
  id: string;
  roomId: string;
  senderId: string;
  senderName?: string;
  senderAvatar?: string;
  senderRole?: string;
  content: string;
  messageType: MessageType;
  status: MessageStatus;
  attachmentUrl?: string;
  attachmentThumbnail?: string;
  replyTo?: ReplyReference;
  reactions?: MessageReaction[];
  isRead: boolean;
  createdAt: string; // ISO 8601
}

export interface ReplyReference {
  messageId: string;
  senderId: string;
  senderName: string;
  content: string; // truncated preview
  messageType: MessageType;
}

export interface MessageReaction {
  emoji: string;
  userId: string;
  userName: string;
}

// ─────────────────────────────────────────────
// Room Types
// ─────────────────────────────────────────────

export interface ChatRoom {
  id: string;
  participantIds: string[];
  title: string;
  subtitle?: string;
  avatarUrl?: string;
  avatarFallback?: string; // initials or icon
  lastMessage?: LastMessagePreview;
  unreadCount: number;
  isPinned?: boolean;
  isMuted?: boolean;
  isOnline?: boolean;
  lastSeenAt?: string;
  createdAt: string;
  updatedAt: string;
  metadata?: Record<string, unknown>; // app-specific data (hotel_id, vendor_id, etc.)
}

export interface LastMessagePreview {
  content: string;
  senderId: string;
  senderName?: string;
  messageType: MessageType;
  createdAt: string;
}

// ─────────────────────────────────────────────
// User / Participant
// ─────────────────────────────────────────────

export interface ChatUser {
  id: string;
  name: string;
  avatarUrl?: string;
  isOnline?: boolean;
  lastSeenAt?: string;
  role?: string;
}

// ─────────────────────────────────────────────
// WebSocket Events
// ─────────────────────────────────────────────

export type WSEventType =
  | 'new_message'
  | 'typing'
  | 'stop_typing'
  | 'read_receipt'
  | 'presence'
  | 'room_updated'
  | 'error';

export interface WSEvent {
  type: WSEventType;
  roomId?: string;
  userId?: string;
  message?: ChatMessage;
  detail?: string;
  timestamp?: string;
}

// ─────────────────────────────────────────────
// Connection State
// ─────────────────────────────────────────────

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'reconnecting';

// ─────────────────────────────────────────────
// Grouped Messages (for rendering)
// ─────────────────────────────────────────────

export interface MessageGroup {
  senderId: string;
  alignment: SenderAlignment;
  messages: ChatMessage[];
  showAvatar: boolean;
  showName: boolean;
  timestamp: string;
}

export interface DateSection {
  type: 'date';
  label: string; // "Today", "Yesterday", "Mar 15, 2026"
  date: string;  // ISO date
}

export interface MessageSection {
  type: 'message';
  group: MessageGroup;
}

export interface UnreadSection {
  type: 'unread';
  count: number;
}

export type ChatSection = DateSection | MessageSection | UnreadSection;

// ─────────────────────────────────────────────
// Callbacks / Handlers
// ─────────────────────────────────────────────

export interface ChatCallbacks {
  onSendMessage: (roomId: string, content: string, messageType?: MessageType, replyTo?: ReplyReference) => Promise<ChatMessage | void>;
  onSendAttachment?: (roomId: string, uri: string, type: MessageType) => Promise<ChatMessage | void>;
  onMarkRead?: (roomId: string) => Promise<void>;
  onTyping?: (roomId: string) => void;
  onLoadMoreMessages?: (roomId: string, beforeCursor?: string) => Promise<ChatMessage[]>;
  onPressRoom?: (room: ChatRoom) => void;
  onPressAvatar?: (user: ChatUser) => void;
  onPressImage?: (imageUrl: string, allImages?: string[]) => void;
  onPressLink?: (url: string) => void;
  onLongPressMessage?: (message: ChatMessage) => void;
  onReaction?: (messageId: string, emoji: string) => void;
  onDeleteMessage?: (messageId: string) => Promise<void>;
  onRetryMessage?: (message: ChatMessage) => Promise<void>;
}

// ─────────────────────────────────────────────
// Pagination
// ─────────────────────────────────────────────

export interface PaginationState {
  hasMore: boolean;
  isLoadingMore: boolean;
  cursor?: string;
}
