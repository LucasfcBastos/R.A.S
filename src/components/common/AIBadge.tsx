import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, BorderRadius } from '../../constants/theme';

interface Props {
  label?: string;
  size?: 'sm' | 'md';
}

export function AIBadge({ label = 'IA', size = 'md' }: Props) {
  const isSmall = size === 'sm';
  return (
    <View style={[styles.container, isSmall && styles.small]}>
      <Ionicons name="sparkles" size={isSmall ? 10 : 12} color="#7C3AED" />
      <Text style={[styles.label, isSmall && styles.labelSmall]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(124, 58, 237, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    gap: 4,
  },
  small: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  label: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.bold,
    color: '#7C3AED',
    letterSpacing: 0.3,
  },
  labelSmall: {
    fontSize: 10,
  },
});
