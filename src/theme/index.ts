/**
 * @hotelaray/chat — Theme System
 *
 * Fully customizable theme for all chat components.
 * Inspired by WhatsApp, Telegram, and iMessage design systems.
 */

export interface ChatBubbleTheme {
  sent: {
    background: string;
    text: string;
    linkText: string;
    timestamp: string;
    replyBar: string;
    replyBackground: string;
    replyText: string;
  };
  received: {
    background: string;
    text: string;
    linkText: string;
    timestamp: string;
    replyBar: string;
    replyBackground: string;
    replyText: string;
  };
  borderRadius: number;
  tailSize: number;
  maxWidthPercent: number;
  groupSpacing: number;       // space between grouped messages (same sender)
  ungroupSpacing: number;     // space between different senders
  fontSize: number;
  timestampFontSize: number;
  statusIconSize: number;
}

export interface ChatInputTheme {
  background: string;
  containerBackground: string;
  text: string;
  placeholder: string;
  placeholderText: string;
  sendButton: string;
  sendButtonDisabled: string;
  sendButtonIcon: string;
  attachButton: string;
  borderColor: string;
  borderRadius: number;
  replyBarColor: string;
  replyBackground: string;
  replyText: string;
  replyCloseButton: string;
  minHeight: number;
  maxHeight: number;
  fontSize: number;
}

export interface ChatListTheme {
  background: string;
  itemBackground: string;
  itemPressedBackground: string;
  title: string;
  subtitle: string;
  timestamp: string;
  unreadBadge: string;
  unreadBadgeText: string;
  unreadTitle: string;     // bold title when unread
  separator: string;
  onlineDot: string;
  offlineDot: string;
  avatarBackground: string;
  avatarText: string;
  avatarSize: number;
  itemPadding: number;
  pinIcon: string;
  muteIcon: string;
}

export interface ChatHeaderTheme {
  background: string;
  title: string;
  subtitle: string;
  backIcon: string;
  avatarSize: number;
  onlineDot: string;
  typingText: string;
  borderBottom: string;
}

export interface TypingIndicatorTheme {
  dotColor: string;
  dotSize: number;
  backgroundColor: string;
  textColor: string;
  fontSize: number;
}

export interface SystemMessageTheme {
  text: string;
  background: string;
  fontSize: number;
  borderRadius: number;
}

export interface ScrollToBottomTheme {
  background: string;
  icon: string;
  badgeBackground: string;
  badgeText: string;
  shadow: string;
  size: number;
}

export interface DateSeparatorTheme {
  background: string;
  text: string;
  fontSize: number;
  borderRadius: number;
}

export interface EmptyStateTheme {
  icon: string;
  title: string;
  subtitle: string;
  actionButton: string;
  actionButtonText: string;
}

export interface ChatTheme {
  name: string;
  dark: boolean;
  colors: {
    primary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
    warning: string;
    overlay: string;
  };
  bubble: ChatBubbleTheme;
  input: ChatInputTheme;
  list: ChatListTheme;
  header: ChatHeaderTheme;
  typing: TypingIndicatorTheme;
  system: SystemMessageTheme;
  scrollToBottom: ScrollToBottomTheme;
  dateSeparator: DateSeparatorTheme;
  emptyState: EmptyStateTheme;
  fonts: {
    regular: string;
    medium: string;
    bold: string;
    mono: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  animation: {
    duration: {
      fast: number;
      normal: number;
      slow: number;
    };
    spring: {
      damping: number;
      stiffness: number;
      mass: number;
    };
  };
}

// ─────────────────────────────────────────────
// Default Theme — WhatsApp-inspired (Light)
// ─────────────────────────────────────────────

export const defaultTheme: ChatTheme = {
  name: 'whatsapp-light',
  dark: false,
  colors: {
    primary: '#075E54',
    background: '#ECE5DD',
    surface: '#FFFFFF',
    text: '#111B21',
    textSecondary: '#667781',
    border: '#E9EDEF',
    error: '#DC3545',
    success: '#25D366',
    warning: '#FFC107',
    overlay: 'rgba(0, 0, 0, 0.5)',
  },
  bubble: {
    sent: {
      background: '#D9FDD3',
      text: '#111B21',
      linkText: '#027EB5',
      timestamp: '#667781',
      replyBar: '#06CF9C',
      replyBackground: 'rgba(6, 207, 156, 0.12)',
      replyText: '#667781',
    },
    received: {
      background: '#FFFFFF',
      text: '#111B21',
      linkText: '#027EB5',
      timestamp: '#667781',
      replyBar: '#7C8B95',
      replyBackground: 'rgba(124, 139, 149, 0.08)',
      replyText: '#667781',
    },
    borderRadius: 12,
    tailSize: 8,
    maxWidthPercent: 78,
    groupSpacing: 2,
    ungroupSpacing: 10,
    fontSize: 15,
    timestampFontSize: 11,
    statusIconSize: 14,
  },
  input: {
    background: '#FFFFFF',
    containerBackground: '#F0F2F5',
    text: '#111B21',
    placeholder: '#8696A0',
    placeholderText: 'Type a message',
    sendButton: '#075E54',
    sendButtonDisabled: '#A0AEB6',
    sendButtonIcon: '#FFFFFF',
    attachButton: '#54656F',
    borderColor: 'transparent',
    borderRadius: 24,
    replyBarColor: '#06CF9C',
    replyBackground: '#F0F2F5',
    replyText: '#667781',
    replyCloseButton: '#8696A0',
    minHeight: 42,
    maxHeight: 120,
    fontSize: 15,
  },
  list: {
    background: '#FFFFFF',
    itemBackground: '#FFFFFF',
    itemPressedBackground: '#F0F2F5',
    title: '#111B21',
    subtitle: '#667781',
    timestamp: '#667781',
    unreadBadge: '#25D366',
    unreadBadgeText: '#FFFFFF',
    unreadTitle: '#111B21',
    separator: '#E9EDEF',
    onlineDot: '#25D366',
    offlineDot: '#A0AEB6',
    avatarBackground: '#DFE5E7',
    avatarText: '#54656F',
    avatarSize: 52,
    itemPadding: 14,
    pinIcon: '#8696A0',
    muteIcon: '#8696A0',
  },
  header: {
    background: '#075E54',
    title: '#FFFFFF',
    subtitle: 'rgba(255, 255, 255, 0.8)',
    backIcon: '#FFFFFF',
    avatarSize: 38,
    onlineDot: '#25D366',
    typingText: '#25D366',
    borderBottom: 'transparent',
  },
  typing: {
    dotColor: '#8696A0',
    dotSize: 6,
    backgroundColor: '#FFFFFF',
    textColor: '#667781',
    fontSize: 13,
  },
  system: {
    text: '#54656F',
    background: 'rgba(225, 218, 208, 0.88)',
    fontSize: 12,
    borderRadius: 8,
  },
  scrollToBottom: {
    background: '#FFFFFF',
    icon: '#54656F',
    badgeBackground: '#25D366',
    badgeText: '#FFFFFF',
    shadow: 'rgba(0, 0, 0, 0.15)',
    size: 40,
  },
  dateSeparator: {
    background: 'rgba(225, 218, 208, 0.88)',
    text: '#54656F',
    fontSize: 12,
    borderRadius: 8,
  },
  emptyState: {
    icon: '#A0AEB6',
    title: '#111B21',
    subtitle: '#667781',
    actionButton: '#075E54',
    actionButtonText: '#FFFFFF',
  },
  fonts: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
    mono: 'Courier',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  animation: {
    duration: {
      fast: 150,
      normal: 250,
      slow: 400,
    },
    spring: {
      damping: 15,
      stiffness: 150,
      mass: 1,
    },
  },
};

// ─────────────────────────────────────────────
// Dark Theme
// ─────────────────────────────────────────────

export const darkTheme: ChatTheme = {
  ...defaultTheme,
  name: 'whatsapp-dark',
  dark: true,
  colors: {
    primary: '#00A884',
    background: '#0B141A',
    surface: '#1F2C34',
    text: '#E9EDEF',
    textSecondary: '#8696A0',
    border: '#233138',
    error: '#F15C6D',
    success: '#00A884',
    warning: '#FFC107',
    overlay: 'rgba(0, 0, 0, 0.7)',
  },
  bubble: {
    ...defaultTheme.bubble,
    sent: {
      background: '#005C4B',
      text: '#E9EDEF',
      linkText: '#53BDEB',
      timestamp: '#8AACB8',
      replyBar: '#06CF9C',
      replyBackground: 'rgba(6, 207, 156, 0.12)',
      replyText: '#8AACB8',
    },
    received: {
      background: '#1F2C34',
      text: '#E9EDEF',
      linkText: '#53BDEB',
      timestamp: '#8696A0',
      replyBar: '#7C8B95',
      replyBackground: 'rgba(124, 139, 149, 0.12)',
      replyText: '#8696A0',
    },
  },
  input: {
    ...defaultTheme.input,
    background: '#1F2C34',
    containerBackground: '#0B141A',
    text: '#E9EDEF',
    placeholder: '#8696A0',
    sendButton: '#00A884',
    sendButtonDisabled: '#3B4A54',
    attachButton: '#8696A0',
    borderColor: 'transparent',
    replyBarColor: '#06CF9C',
    replyBackground: '#1F2C34',
    replyText: '#8696A0',
    replyCloseButton: '#8696A0',
  },
  list: {
    ...defaultTheme.list,
    background: '#111B21',
    itemBackground: '#111B21',
    itemPressedBackground: '#1F2C34',
    title: '#E9EDEF',
    subtitle: '#8696A0',
    timestamp: '#8696A0',
    unreadBadge: '#00A884',
    unreadTitle: '#E9EDEF',
    separator: '#233138',
    avatarBackground: '#2A3942',
    avatarText: '#8696A0',
  },
  header: {
    ...defaultTheme.header,
    background: '#1F2C34',
    title: '#E9EDEF',
    subtitle: '#8696A0',
    backIcon: '#E9EDEF',
    typingText: '#00A884',
    borderBottom: '#233138',
  },
  typing: {
    ...defaultTheme.typing,
    dotColor: '#8696A0',
    backgroundColor: '#1F2C34',
    textColor: '#8696A0',
  },
  system: {
    ...defaultTheme.system,
    text: '#8696A0',
    background: 'rgba(31, 44, 52, 0.92)',
  },
  scrollToBottom: {
    ...defaultTheme.scrollToBottom,
    background: '#1F2C34',
    icon: '#8696A0',
    shadow: 'rgba(0, 0, 0, 0.3)',
  },
  dateSeparator: {
    ...defaultTheme.dateSeparator,
    background: 'rgba(31, 44, 52, 0.92)',
    text: '#8696A0',
  },
  emptyState: {
    ...defaultTheme.emptyState,
    icon: '#3B4A54',
    title: '#E9EDEF',
    subtitle: '#8696A0',
    actionButton: '#00A884',
  },
};

// ─────────────────────────────────────────────
// Luxury Theme (HotelAray brand)
// ─────────────────────────────────────────────

export const luxuryTheme: ChatTheme = {
  ...defaultTheme,
  name: 'luxury',
  dark: false,
  colors: {
    primary: '#1B4332',
    background: '#FAF8F5',
    surface: '#FFFFFF',
    text: '#2D3436',
    textSecondary: '#8B8680',
    border: '#EDE8E3',
    error: '#C0392B',
    success: '#1B4332',
    warning: '#D4A574',
    overlay: 'rgba(0, 0, 0, 0.45)',
  },
  bubble: {
    ...defaultTheme.bubble,
    sent: {
      background: '#1B4332',
      text: '#FFFFFF',
      linkText: '#D4A574',
      timestamp: 'rgba(255, 255, 255, 0.6)',
      replyBar: '#D4A574',
      replyBackground: 'rgba(212, 165, 116, 0.15)',
      replyText: 'rgba(255, 255, 255, 0.7)',
    },
    received: {
      background: '#FFFFFF',
      text: '#2D3436',
      linkText: '#1B4332',
      timestamp: '#8B8680',
      replyBar: '#1B4332',
      replyBackground: 'rgba(27, 67, 50, 0.06)',
      replyText: '#8B8680',
    },
    borderRadius: 16,
    tailSize: 6,
  },
  input: {
    ...defaultTheme.input,
    background: '#FFFFFF',
    containerBackground: '#FAF8F5',
    text: '#2D3436',
    placeholder: '#8B8680',
    placeholderText: 'Write a message...',
    sendButton: '#1B4332',
    sendButtonDisabled: '#C8C3BD',
    attachButton: '#8B8680',
    borderColor: '#EDE8E3',
    borderRadius: 28,
    replyBarColor: '#D4A574',
    replyBackground: '#FAF8F5',
    replyText: '#8B8680',
    replyCloseButton: '#8B8680',
  },
  list: {
    ...defaultTheme.list,
    background: '#FAF8F5',
    itemBackground: '#FFFFFF',
    itemPressedBackground: '#F5F0EB',
    title: '#2D3436',
    subtitle: '#8B8680',
    timestamp: '#8B8680',
    unreadBadge: '#D4A574',
    unreadBadgeText: '#FFFFFF',
    unreadTitle: '#2D3436',
    separator: '#EDE8E3',
    onlineDot: '#1B4332',
    offlineDot: '#C8C3BD',
    avatarBackground: '#EDE8E3',
    avatarText: '#8B8680',
    avatarSize: 52,
  },
  header: {
    ...defaultTheme.header,
    background: '#1B4332',
    title: '#FFFFFF',
    subtitle: 'rgba(255, 255, 255, 0.75)',
    backIcon: '#FFFFFF',
    onlineDot: '#D4A574',
    typingText: '#D4A574',
    borderBottom: 'transparent',
  },
  typing: {
    ...defaultTheme.typing,
    dotColor: '#8B8680',
    backgroundColor: '#FFFFFF',
  },
  system: {
    ...defaultTheme.system,
    text: '#8B8680',
    background: 'rgba(237, 232, 227, 0.9)',
  },
  dateSeparator: {
    ...defaultTheme.dateSeparator,
    background: 'rgba(237, 232, 227, 0.9)',
    text: '#8B8680',
  },
  emptyState: {
    ...defaultTheme.emptyState,
    actionButton: '#1B4332',
  },
  fonts: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
    mono: 'Courier',
  },
};
