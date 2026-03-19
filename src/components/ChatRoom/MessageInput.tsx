/**
 * MessageInput — Rich message composer with reply preview.
 *
 * Features:
 * - Auto-growing text input (up to maxHeight)
 * - Animated send button (appears when text is present)
 * - Reply preview bar with close button
 * - Attachment button (camera, file)
 * - Enter to send (web), Shift+Enter for newline
 * - Typing indicator throttle
 * - Accessible labels
 */
import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  View,
  TextInput,
  Pressable,
  Text,
  Animated,
  StyleSheet,
  Platform,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';
import type { ReplyReference } from '../../types';
import { useChatTheme, useChatCallbacks } from '../ChatProvider';

interface MessageInputProps {
  roomId: string;
  replyTo?: ReplyReference | null;
  onClearReply?: () => void;
  onSend?: (content: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

const TYPING_THROTTLE_MS = 2000;
const MAX_MESSAGE_LENGTH = 5000;

export function MessageInput({
  roomId,
  replyTo,
  onClearReply,
  onSend,
  placeholder,
  disabled = false,
}: MessageInputProps) {
  const theme = useChatTheme();
  const callbacks = useChatCallbacks();
  const [text, setText] = useState('');
  const [inputHeight, setInputHeight] = useState(theme.input.minHeight);
  const lastTypingRef = useRef(0);
  const inputRef = useRef<TextInput>(null);
  const sendButtonScale = useRef(new Animated.Value(0)).current;

  const hasText = text.trim().length > 0;

  // Animate send button
  useEffect(() => {
    Animated.spring(sendButtonScale, {
      toValue: hasText ? 1 : 0,
      damping: 12,
      stiffness: 200,
      useNativeDriver: true,
    }).start();
  }, [hasText]);

  // Focus input when reply is set
  useEffect(() => {
    if (replyTo) {
      inputRef.current?.focus();
    }
  }, [replyTo]);

  const handleChangeText = useCallback(
    (value: string) => {
      if (value.length > MAX_MESSAGE_LENGTH) return;
      setText(value);

      // Throttled typing indicator
      const now = Date.now();
      if (now - lastTypingRef.current > TYPING_THROTTLE_MS && value.trim().length > 0) {
        lastTypingRef.current = now;
        callbacks.onTyping?.(roomId);
      }
    },
    [roomId, callbacks],
  );

  const handleSend = useCallback(() => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;

    if (onSend) {
      onSend(trimmed);
    } else {
      callbacks.onSendMessage(roomId, trimmed, 'text', replyTo ?? undefined);
    }

    setText('');
    setInputHeight(theme.input.minHeight);
    onClearReply?.();
  }, [text, roomId, replyTo, disabled, onSend, callbacks, onClearReply, theme.input.minHeight]);

  // Web: Enter to send, Shift+Enter for newline
  const handleKeyPress = useCallback(
    (e: NativeSyntheticEvent<TextInputKeyPressEventData>) => {
      if (Platform.OS === 'web') {
        const nativeEvent = e.nativeEvent as unknown as { key: string; shiftKey?: boolean };
        if (nativeEvent.key === 'Enter' && !nativeEvent.shiftKey) {
          e.preventDefault();
          handleSend();
        }
      }
    },
    [handleSend],
  );

  const handleContentSizeChange = useCallback(
    (e: { nativeEvent: { contentSize: { height: number } } }) => {
      const newHeight = Math.min(
        Math.max(e.nativeEvent.contentSize.height, theme.input.minHeight),
        theme.input.maxHeight,
      );
      setInputHeight(newHeight);
    },
    [theme.input],
  );

  return (
    <View style={[styles.wrapper, { backgroundColor: theme.input.containerBackground }]}>
      {/* Reply preview */}
      {replyTo && (
        <View style={[styles.replyPreview, { backgroundColor: theme.input.replyBackground }]}>
          <View style={[styles.replyBar, { backgroundColor: theme.input.replyBarColor }]} />
          <View style={styles.replyContent}>
            <Text style={[styles.replyName, { color: theme.input.replyBarColor }]} numberOfLines={1}>
              {replyTo.senderName}
            </Text>
            <Text style={[styles.replyText, { color: theme.input.replyText }]} numberOfLines={1}>
              {replyTo.messageType === 'image' ? '\uD83D\uDCF7 Photo' : replyTo.content}
            </Text>
          </View>
          <Pressable
            onPress={onClearReply}
            style={styles.replyClose}
            accessibilityRole="button"
            accessibilityLabel="Cancel reply"
          >
            <Text style={[styles.replyCloseIcon, { color: theme.input.replyCloseButton }]}>{'\u2715'}</Text>
          </Pressable>
        </View>
      )}

      {/* Input row */}
      <View style={styles.inputRow}>
        {/* Attach button */}
        <Pressable
          style={styles.attachButton}
          accessibilityRole="button"
          accessibilityLabel="Attach file"
        >
          <Text style={[styles.attachIcon, { color: theme.input.attachButton }]}>{'\uD83D\uDCCE'}</Text>
        </Pressable>

        {/* Text input */}
        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor: theme.input.background,
              borderRadius: theme.input.borderRadius,
              borderColor: theme.input.borderColor,
              borderWidth: theme.input.borderColor === 'transparent' ? 0 : 1,
              minHeight: theme.input.minHeight,
            },
          ]}
        >
          <TextInput
            ref={inputRef}
            value={text}
            onChangeText={handleChangeText}
            onKeyPress={handleKeyPress}
            onContentSizeChange={handleContentSizeChange}
            placeholder={placeholder ?? theme.input.placeholderText}
            placeholderTextColor={theme.input.placeholder}
            multiline
            maxLength={MAX_MESSAGE_LENGTH}
            editable={!disabled}
            style={[
              styles.input,
              {
                color: theme.input.text,
                fontSize: theme.input.fontSize,
                height: inputHeight,
                maxHeight: theme.input.maxHeight,
              },
            ]}
            accessibilityLabel="Message input"
            accessibilityHint="Type your message here"
          />
        </View>

        {/* Send button */}
        <Animated.View
          style={[
            styles.sendButtonWrapper,
            {
              transform: [{ scale: sendButtonScale }],
              opacity: sendButtonScale,
            },
          ]}
        >
          <Pressable
            onPress={handleSend}
            disabled={!hasText || disabled}
            style={({ pressed }: { pressed: boolean }) => [
              styles.sendButton,
              {
                backgroundColor: hasText ? theme.input.sendButton : theme.input.sendButtonDisabled,
              },
              pressed && { transform: [{ scale: 0.9 }] },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Send message"
          >
            <Text style={[styles.sendIcon, { color: theme.input.sendButtonIcon }]}>{'\u27A4'}</Text>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 6,
    paddingVertical: 6,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
  },
  attachButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachIcon: {
    fontSize: 22,
  },
  inputContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  input: {
    paddingTop: Platform.OS === 'ios' ? 10 : 8,
    paddingBottom: Platform.OS === 'ios' ? 10 : 8,
    textAlignVertical: 'center',
  },
  sendButtonWrapper: {
    marginBottom: 2,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendIcon: {
    fontSize: 18,
    marginLeft: 2,
  },
  replyPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    borderRadius: 8,
    overflow: 'hidden',
    marginHorizontal: 4,
  },
  replyBar: {
    width: 3,
    alignSelf: 'stretch',
  },
  replyContent: {
    flex: 1,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  replyName: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 1,
  },
  replyText: {
    fontSize: 13,
  },
  replyClose: {
    padding: 8,
  },
  replyCloseIcon: {
    fontSize: 14,
    fontWeight: '600',
  },
});
