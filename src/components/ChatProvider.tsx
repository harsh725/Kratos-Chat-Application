/**
 * ChatProvider — Root context for all @hotelaray/chat components.
 *
 * Wrap your chat screens with this provider to inject theme, current user,
 * and callback handlers into all child components.
 */
import React, { createContext, useContext, useMemo } from 'react';
import type { ChatTheme } from '../theme';
import type { ChatUser, ChatCallbacks } from '../types';
import { defaultTheme } from '../theme';

interface ChatContextValue {
  theme: ChatTheme;
  currentUser: ChatUser;
  callbacks: ChatCallbacks;
}

const ChatContext = createContext<ChatContextValue | null>(null);

export function useChatContext(): ChatContextValue {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error(
      'useChatContext must be used within a <ChatProvider>. ' +
      'Wrap your chat screens with <ChatProvider> at the top level.'
    );
  }
  return ctx;
}

export function useChatTheme(): ChatTheme {
  return useChatContext().theme;
}

export function useCurrentUser(): ChatUser {
  return useChatContext().currentUser;
}

export function useChatCallbacks(): ChatCallbacks {
  return useChatContext().callbacks;
}

interface ChatProviderProps {
  theme?: Partial<ChatTheme>;
  currentUser: ChatUser;
  callbacks: ChatCallbacks;
  children: React.ReactNode;
}

export function ChatProvider({ theme: themeOverride, currentUser, callbacks, children }: ChatProviderProps) {
  const theme = useMemo(() => {
    if (!themeOverride) return defaultTheme;
    return deepMerge(
      defaultTheme as unknown as Record<string, unknown>,
      themeOverride as unknown as Record<string, unknown>,
    ) as unknown as ChatTheme;
  }, [themeOverride]);

  const value = useMemo(
    () => ({ theme, currentUser, callbacks }),
    [theme, currentUser, callbacks],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

// Deep merge utility for theme overrides
function deepMerge(target: Record<string, unknown>, source: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = { ...target };
  for (const key of Object.keys(source)) {
    const sourceVal = source[key];
    const targetVal = target[key];
    if (
      sourceVal &&
      typeof sourceVal === 'object' &&
      !Array.isArray(sourceVal) &&
      targetVal &&
      typeof targetVal === 'object' &&
      !Array.isArray(targetVal)
    ) {
      result[key] = deepMerge(
        targetVal as Record<string, unknown>,
        sourceVal as Record<string, unknown>,
      );
    } else {
      result[key] = sourceVal;
    }
  }
  return result;
}
