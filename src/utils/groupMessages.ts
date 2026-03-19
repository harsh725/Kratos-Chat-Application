/**
 * Groups consecutive messages by sender and inserts date separators.
 * Produces the data structure that MessageList renders.
 */
import type { ChatMessage, ChatSection, MessageGroup, SenderAlignment } from '../types';

const GROUP_TIME_THRESHOLD_MS = 2 * 60 * 1000; // 2 minutes

export function isSameDay(a: string, b: string): boolean {
  const da = new Date(a);
  const db = new Date(b);
  return (
    da.getFullYear() === db.getFullYear() &&
    da.getMonth() === db.getMonth() &&
    da.getDate() === db.getDate()
  );
}

export function formatDateLabel(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.floor((today.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) {
    return date.toLocaleDateString('en-US', { weekday: 'long' });
  }
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/**
 * Groups messages into sections for rendering.
 *
 * @param messages - Chronologically sorted messages (oldest first)
 * @param currentUserId - The logged-in user's ID
 * @param firstUnreadId - Optional: ID of first unread message (inserts separator)
 */
export function groupMessages(
  messages: ChatMessage[],
  currentUserId: string,
  firstUnreadId?: string,
): ChatSection[] {
  if (messages.length === 0) return [];

  const sections: ChatSection[] = [];
  let currentGroup: ChatMessage[] = [];
  let currentSenderId: string | null = null;
  let currentDay: string | null = null;

  const flushGroup = () => {
    if (currentGroup.length === 0) return;
    const senderId = currentGroup[0].senderId;
    const alignment: SenderAlignment = senderId === currentUserId ? 'right' : 'left';

    const group: MessageGroup = {
      senderId,
      alignment,
      messages: [...currentGroup],
      showAvatar: alignment === 'left',
      showName: alignment === 'left' && currentGroup[0].senderName !== undefined,
      timestamp: currentGroup[currentGroup.length - 1].createdAt,
    };

    sections.push({ type: 'message', group });
    currentGroup = [];
  };

  for (const msg of messages) {
    // Insert date separator when day changes
    const msgDay = new Date(msg.createdAt).toDateString();
    if (msgDay !== currentDay) {
      flushGroup();
      currentDay = msgDay;
      sections.push({
        type: 'date',
        label: formatDateLabel(msg.createdAt),
        date: msg.createdAt,
      });
    }

    // Insert unread separator
    if (firstUnreadId && msg.id === firstUnreadId) {
      flushGroup();
      sections.push({ type: 'unread', count: 0 });
    }

    // System messages are always solo
    if (msg.messageType === 'system') {
      flushGroup();
      sections.push({
        type: 'message',
        group: {
          senderId: msg.senderId,
          alignment: 'left',
          messages: [msg],
          showAvatar: false,
          showName: false,
          timestamp: msg.createdAt,
        },
      });
      currentSenderId = null;
      continue;
    }

    // Group by same sender within time threshold
    const shouldGroup =
      msg.senderId === currentSenderId &&
      currentGroup.length > 0 &&
      Math.abs(
        new Date(msg.createdAt).getTime() -
        new Date(currentGroup[currentGroup.length - 1].createdAt).getTime()
      ) < GROUP_TIME_THRESHOLD_MS;

    if (!shouldGroup) {
      flushGroup();
      currentSenderId = msg.senderId;
    }

    currentGroup.push(msg);
  }

  // Flush remaining
  flushGroup();

  return sections;
}
