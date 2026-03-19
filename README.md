# @kratos/chat

World-class chat UI components for React Native — WhatsApp/Telegram quality messaging experience.

A complete, themeable, **fully generic** chat SDK that works with **any backend**. No app-specific dependencies. Just pass your data and callbacks.

## Features

- **WhatsApp-quality bubbles** with grouped messages, tails, and tight spacing
- **Inline timestamps** with sent/delivered/read checkmarks
- **Typing indicator** with animated bouncing dots
- **Reply previews** with colored bar (Telegram-style)
- **Scroll-to-bottom FAB** with unread count badge
- **Date separators** ("Today", "Yesterday", "Mar 15")
- **Unread message separator** between read and new messages
- **Conversation list** with avatars, previews, badges, presence dots
- **Connection status banner** (connecting, reconnecting, offline)
- **3 built-in themes**: WhatsApp Light, WhatsApp Dark, Luxury
- **Fully customizable** — every color, size, font, spacing is themeable
- **100% Generic** — no backend dependency, works with REST, WebSocket, GraphQL, Firebase, Supabase
- **Cross-platform** — React Native (iOS, Android, Web via Expo)

## Install

```bash
npm install @kratos/chat
# or
yarn add @kratos/chat
```

**Peer dependencies:** `react >= 18.0.0`, `react-native >= 0.72.0`

## Quick Start

### 1. Wrap with ChatProvider

```tsx
import { ChatProvider, defaultTheme } from '@kratos/chat';
import type { ChatUser, ChatCallbacks } from '@kratos/chat';

const currentUser: ChatUser = {
  id: 'user-1',
  name: 'John Doe',
  avatarUrl: 'https://example.com/avatar.jpg',
};

const callbacks: ChatCallbacks = {
  onSendMessage: async (roomId, content, messageType, replyTo) => {
    await myApi.sendMessage(roomId, content);
  },
  onTyping: (roomId) => {
    myWebSocket.send({ type: 'typing', roomId });
  },
  onMarkRead: async (roomId) => {
    await myApi.markRead(roomId);
  },
  onPressRoom: (room) => {
    navigation.navigate('ChatRoom', { roomId: room.id });
  },
};

<ChatProvider currentUser={currentUser} callbacks={callbacks} theme={defaultTheme}>
  {children}
</ChatProvider>
```

### 2. Chat Room Screen

```tsx
import { ChatRoomView } from '@kratos/chat';
import type { ChatMessage, ChatUser } from '@kratos/chat';

const messages: ChatMessage[] = [...]; // from your API
const participant: ChatUser = { id: 'user-2', name: 'Jane', isOnline: true };

<ChatRoomView
  roomId="room-123"
  messages={messages}
  participant={participant}
  isTyping={isOtherUserTyping}
  onBackPress={() => navigation.goBack()}
  emptyTitle="No messages yet"
  emptySubtitle="Send a message to start the conversation"
/>
```

### 3. Chat List Screen

```tsx
import { ChatListView } from '@kratos/chat';
import type { ChatRoom } from '@kratos/chat';

const rooms: ChatRoom[] = [...]; // from your API

<ChatListView
  rooms={rooms}
  connectionStatus="connected"
  onPressRoom={(room) => navigation.navigate('ChatRoom', { roomId: room.id })}
  onRefresh={() => refetchRooms()}
  emptyTitle="No conversations yet"
  emptyActionLabel="Start Chatting"
  onEmptyAction={() => navigation.navigate('Contacts')}
/>
```

## API Reference

### Types

#### `ChatMessage`
```typescript
interface ChatMessage {
  id: string;
  roomId: string;
  senderId: string;
  senderName?: string;
  senderAvatar?: string;
  senderRole?: string;
  content: string;
  messageType: 'text' | 'image' | 'file' | 'system' | 'audio' | 'video';
  status: 'sending' | 'sent' | 'delivered' | 'read' | 'failed';
  attachmentUrl?: string;
  attachmentThumbnail?: string;
  replyTo?: ReplyReference;
  reactions?: MessageReaction[];
  isRead: boolean;
  createdAt: string; // ISO 8601
}
```

#### `ChatRoom`
```typescript
interface ChatRoom {
  id: string;
  participantIds: string[];
  title: string;
  subtitle?: string;
  avatarUrl?: string;
  avatarFallback?: string;
  lastMessage?: LastMessagePreview;
  unreadCount: number;
  isPinned?: boolean;
  isMuted?: boolean;
  isOnline?: boolean;
  lastSeenAt?: string;
  createdAt: string;
  updatedAt: string;
  metadata?: Record<string, unknown>; // your app-specific data
}
```

#### `ChatUser`
```typescript
interface ChatUser {
  id: string;
  name: string;
  avatarUrl?: string;
  isOnline?: boolean;
  lastSeenAt?: string;
  role?: string;
}
```

#### `ChatCallbacks`
```typescript
interface ChatCallbacks {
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
```

### Components

| Component | Description |
|-----------|-------------|
| `ChatProvider` | Root context — injects theme, user, callbacks into all children |
| `ChatRoomView` | Complete chat room (header + messages + input) |
| `ChatListView` | Complete conversation list with sorting, badges, pull-to-refresh |
| `ChatHeader` | WhatsApp-style header with avatar, name, typing status |
| `MessageList` | Inverted FlatList with grouping, date separators, load-more |
| `MessageBubble` | Individual message bubble with reply preview, links, status |
| `MessageInput` | Rich composer with auto-grow, reply bar, attach, typing throttle |
| `MessageStatus` | Checkmark icons (sending → sent → delivered → read → failed) |
| `TypingIndicator` | Animated bouncing dots |
| `DateSeparator` | Centered pill with date label |
| `UnreadSeparator` | "New Messages" divider |
| `ScrollToBottom` | FAB with spring animation and unread badge |
| `ChatListItem` | Single conversation row with avatar, preview, badge |
| `UnreadBadge` | Circular count badge |
| `Avatar` | Image with fallback initials and presence dot |

### Themes

```tsx
import { defaultTheme, darkTheme, luxuryTheme } from '@kratos/chat';

// Or create your own by extending any theme:
const myBrandTheme = {
  ...defaultTheme,
  name: 'my-brand',
  colors: { ...defaultTheme.colors, primary: '#FF6B6B' },
  bubble: {
    ...defaultTheme.bubble,
    sent: { ...defaultTheme.bubble.sent, background: '#FF6B6B', text: '#FFFFFF' },
  },
};
```

Every visual property is customizable via the `ChatTheme` interface: colors, bubble styles, input styles, list styles, header styles, fonts, spacing, and animations.

## Component Architecture

```
ChatProvider (context: theme + user + callbacks)
├── ChatListView
│   └── ChatListItem
│       ├── Avatar (with presence dot)
│       └── UnreadBadge
│
└── ChatRoomView
    ├── ChatHeader (avatar + name + status)
    ├── MessageList (inverted FlatList)
    │   ├── DateSeparator
    │   ├── UnreadSeparator
    │   ├── MessageBubble (grouped, with tails)
    │   │   ├── MessageStatus (checkmarks)
    │   │   └── ReplyPreview
    │   ├── TypingIndicator (animated dots)
    │   └── ScrollToBottom (FAB + badge)
    └── MessageInput
        ├── ReplyPreview (cancelable)
        ├── AttachButton
        ├── TextInput (auto-growing)
        └── SendButton (animated)
```

## Integration Pattern

The package is **backend-agnostic**. You write a thin adapter layer to map your backend data to the generic types:

```typescript
// Example: mapping your backend response to ChatMessage
function mapApiMessage(apiMsg: YourApiMessage): ChatMessage {
  return {
    id: apiMsg.id,
    roomId: apiMsg.conversation_id,
    senderId: apiMsg.author_id,
    content: apiMsg.body,
    messageType: 'text',
    status: apiMsg.read ? 'read' : 'sent',
    isRead: apiMsg.read,
    createdAt: apiMsg.timestamp,
  };
}
```

## License

MIT
