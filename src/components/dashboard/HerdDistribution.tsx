import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { HerdStats } from '../../types';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';
import { ProgressBar } from '../common/ProgressBar';

interface Props {
  stats: HerdStats;
}

export function HerdDistribution({ stats }: Props) {
  const items = [
    { label: 'Normal', value: stats.totalAnimals - stats.attentionAnimals - stats.alertAnimals - stats.offlineAnimals, color: Colors.success },
    { label: 'Atenção', value: stats.attentionAnimals, color: Colors.warning },
    { label: 'Alerta', value: stats.alertAnimals, color: Colors.danger },
    { label: 'Offline', value: stats.offlineAnimals, color: Colors.gray400 },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Distribuição do Rebanho</Text>
      <View style={styles.donut}>
        {items.map((item) => {
          const pct = (item.value / stats.totalAnimals) * 100;
          return (
            <View key={item.label} style={[styles.segment, { flex: item.value, backgroundColor: item.color }]} />
          );
        })}
      </View>
      <View style={styles.list}>
        {items.map((item) => {
          const pct = Math.round((item.value / stats.totalAnimals) * 100);
          return (
            <View key={item.label} style={styles.row}>
              <View style={styles.left}>
                <View style={[styles.dot, { backgroundColor: item.color }]} />
                <Text style={styles.label}>{item.label}</Text>
              </View>
              <Text style={styles.value}>{item.value}</Text>
              <Text style={[styles.pct, { color: item.color }]}>{pct}%</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.sm },
  title: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textSecondary,
  },
  donut: {
    flexDirection: 'row',
    height: 12,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    gap: 2,
  },
  segment: {
    height: '100%',
    borderRadius: BorderRadius.full,
  },
  list: { gap: Spacing.xs },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  label: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.fontWeight.medium,
  },
  value: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
    minWidth: 32,
    textAlign: 'right',
  },
  pct: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.semibold,
    minWidth: 36,
    textAlign: 'right',
  },
});
