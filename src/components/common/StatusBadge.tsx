import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AnimalStatus } from '../../types';
import { Colors, Typography, BorderRadius, Spacing } from '../../constants/theme';

interface Props {
  status: AnimalStatus;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const STATUS_CONFIG = {
  normal: {
    color: Colors.success,
    bg: Colors.successLight,
    glass: Colors.successGlass,
    label: 'Normal',
    dot: '#4CAF50',
  },
  attention: {
    color: Colors.warning,
    bg: Colors.warningLight,
    glass: Colors.warningGlass,
    label: 'Atenção',
    dot: '#FFA726',
  },
  alert: {
    color: Colors.danger,
    bg: Colors.dangerLight,
    glass: Colors.dangerGlass,
    label: 'Alerta',
    dot: '#EF5350',
  },
  offline: {
    color: Colors.gray500,
    bg: Colors.gray100,
    glass: 'rgba(107,114,128,0.12)',
    label: 'Offline',
    dot: '#9CA3AF',
  },
};

const DOT_SIZE = { sm: 8, md: 10, lg: 12 };
const FONT_SIZE = { sm: Typography.fontSize.xs, md: Typography.fontSize.sm, lg: Typography.fontSize.base };

export function StatusBadge({ status, size = 'md', showLabel = true }: Props) {
  const cfg = STATUS_CONFIG[status];
  const dotSize = DOT_SIZE[size];
  const fontSize = FONT_SIZE[size];

  return (
    <View style={[styles.container, { backgroundColor: cfg.bg, paddingHorizontal: showLabel ? Spacing.sm : Spacing.xs }]}>
      <View style={[styles.dot, { width: dotSize, height: dotSize, backgroundColor: cfg.dot }]} />
      {showLabel && (
        <Text style={[styles.label, { color: cfg.color, fontSize }]}>{cfg.label}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    gap: 5,
    alignSelf: 'flex-start',
  },
  dot: {
    borderRadius: BorderRadius.full,
  },
  label: {
    fontWeight: Typography.fontWeight.semibold,
  },
});
