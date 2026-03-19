/**
 * Avatar — Circular avatar with online presence indicator.
 *
 * Features:
 * - Image with graceful fallback to initials
 * - Online/offline/away presence dot
 * - Configurable size
 * - Press handler for profile viewing
 */
import React, { useState, useCallback } from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { useChatTheme } from '../ChatProvider';

interface AvatarProps {
  imageUrl?: string;
  name: string;
  size?: number;
  isOnline?: boolean;
  showPresence?: boolean;
  onPress?: () => void;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

// Deterministic color from name (for consistent avatar colors)
function getAvatarColor(name: string): string {
  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
    '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
    '#BB8FCE', '#85C1E9', '#82E0AA', '#F0B27A',
    '#D7BDE2', '#A3E4D7', '#F9E79F', '#AED6F1',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export function Avatar({ imageUrl, name, size, isOnline, showPresence = false, onPress }: AvatarProps) {
  const theme = useChatTheme();
  const [imageError, setImageError] = useState(false);
  const avatarSize = size ?? theme.list.avatarSize;
  const presenceDotSize = Math.max(10, avatarSize * 0.22);

  const handleImageError = useCallback(() => setImageError(true), []);
  const showImage = imageUrl && !imageError;

  const containerStyle = {
    width: avatarSize,
    height: avatarSize,
    borderRadius: avatarSize / 2,
  };

  const initialsStyle = {
    ...containerStyle,
    backgroundColor: showImage ? 'transparent' : getAvatarColor(name),
  };

  const fontSizeStyle = {
    fontSize: avatarSize * 0.38,
    color: '#FFFFFF',
    fontWeight: '600' as const,
    letterSpacing: 0.5,
  };

  const presenceDotStyle = {
    width: presenceDotSize,
    height: presenceDotSize,
    borderRadius: presenceDotSize / 2,
    backgroundColor: isOnline ? theme.list.onlineDot : theme.list.offlineDot,
    borderWidth: 2,
    borderColor: theme.list.itemBackground,
    position: 'absolute' as const,
    bottom: 0,
    right: 0,
  };

  const content = (
    <View style={containerStyle}>
      {showImage ? (
        <Image
          source={{ uri: imageUrl }}
          style={[containerStyle, styles.image]}
          onError={handleImageError}
        />
      ) : (
        <View style={[initialsStyle, styles.initialsContainer]}>
          <Text style={fontSizeStyle}>{getInitials(name)}</Text>
        </View>
      )}
      {showPresence && <View style={presenceDotStyle} />}
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`${name}'s avatar`}>
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  image: {
    resizeMode: 'cover',
  },
  initialsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
