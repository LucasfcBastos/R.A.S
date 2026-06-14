import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, BorderRadius, Shadows, Spacing } from '../../constants/theme';

const ITEMS = [
  { color: Colors.success, label: 'Normal' },
  { color: Colors.warning, label: 'Atenção' },
  { color: Colors.danger, label: 'Alerta' },
  { color: Colors.gray400, label: 'Offline' },
];

export function MapLegend() {
  return (
    <View style={styles.container}>
      {ITEMS.map((item) => (
        <View key={item.label} style={styles.item}>
          <View style={[styles.dot, { backgroundColor: item.color }]} />
          <Text style={styles.label}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: BorderRadius.xl,
    padding: Spacing.sm,
    gap: Spacing.xs,
    ...Shadows.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  label: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textPrimary,
    fontWeight: Typography.fontWeight.medium,
  },
});
