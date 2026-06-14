import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';

interface Props {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  iconBg?: string;
  trend?: { value: number; label: string };
  style?: ViewStyle;
  size?: 'sm' | 'md';
}

export function MetricCard({
  title,
  value,
  subtitle,
  icon,
  iconColor = Colors.primary,
  iconBg = Colors.primaryGlass,
  trend,
  style,
  size = 'md',
}: Props) {
  const isSmall = size === 'sm';

  return (
    <View style={[styles.container, style]}>
      <View style={styles.header}>
        <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
          <Ionicons name={icon} size={isSmall ? 18 : 22} color={iconColor} />
        </View>
        {trend && (
          <View style={[styles.trend, { backgroundColor: trend.value >= 0 ? Colors.successLight : Colors.dangerLight }]}>
            <Ionicons
              name={trend.value >= 0 ? 'trending-up' : 'trending-down'}
              size={12}
              color={trend.value >= 0 ? Colors.success : Colors.danger}
            />
            <Text style={[styles.trendText, { color: trend.value >= 0 ? Colors.success : Colors.danger }]}>
              {Math.abs(trend.value)}%
            </Text>
          </View>
        )}
      </View>

      <Text style={[styles.value, isSmall && styles.valueSmall]}>{value}</Text>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    ...Shadows.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trend: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xs,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    gap: 2,
  },
  trendText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.semibold,
  },
  value: {
    fontSize: Typography.fontSize['3xl'],
    fontWeight: Typography.fontWeight.extrabold,
    color: Colors.textPrimary,
    lineHeight: 34,
  },
  valueSmall: {
    fontSize: Typography.fontSize['2xl'],
    lineHeight: 28,
  },
  title: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.fontWeight.medium,
    marginTop: 2,
  },
  subtitle: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textTertiary,
    marginTop: 2,
  },
});
