import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors, BorderRadius, Shadows, Spacing } from '../../constants/theme';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'glass' | 'elevated';
  padding?: number;
}

export function Card({ children, style, variant = 'default', padding = Spacing.base }: Props) {
  return (
    <View style={[styles.base, styles[variant], { padding }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
  },
  default: {
    backgroundColor: Colors.surface,
    ...Shadows.md,
  },
  glass: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    ...Shadows.sm,
  },
  elevated: {
    backgroundColor: Colors.surface,
    ...Shadows.lg,
  },
});
