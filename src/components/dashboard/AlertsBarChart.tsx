import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { WeeklyAlerts } from '../../types';
import { Colors, Typography, Spacing } from '../../constants/theme';

interface Props {
  data: WeeklyAlerts[];
}

const BAR_MAX_H = 56;

export function AlertsBarChart({ data }: Props) {
  const maxCount = Math.max(...data.map((d) => d.count), 1);

  return (
    <View>
      <Text style={styles.title}>Alertas por dia (últimos 7 dias)</Text>
      <View style={styles.chart}>
        {data.map((day) => (
          <View key={day.day} style={styles.col}>
            <View style={styles.barGroup}>
              <View
                style={[
                  styles.bar,
                  {
                    height: (day.count / maxCount) * BAR_MAX_H,
                    backgroundColor: Colors.secondaryGlass.replace('0.12', '0.5'),
                  },
                ]}
              />
              {day.critical > 0 && (
                <View
                  style={[
                    styles.barCritical,
                    { height: (day.critical / maxCount) * BAR_MAX_H },
                  ]}
                />
              )}
            </View>
            <Text style={styles.dayLabel}>{day.day}</Text>
            <Text style={styles.countLabel}>{day.count}</Text>
          </View>
        ))}
      </View>
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: Colors.secondary }]} />
          <Text style={styles.legendText}>Total</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: Colors.danger }]} />
          <Text style={styles.legendText}>Críticos</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.xs,
    height: BAR_MAX_H + 40,
  },
  col: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  barGroup: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: BAR_MAX_H,
  },
  bar: {
    width: '70%',
    borderRadius: 4,
    position: 'absolute',
    bottom: 0,
    backgroundColor: Colors.secondary,
    opacity: 0.4,
  },
  barCritical: {
    width: '70%',
    borderRadius: 4,
    position: 'absolute',
    bottom: 0,
    backgroundColor: Colors.danger,
    opacity: 0.75,
  },
  dayLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    marginTop: 4,
    fontWeight: Typography.fontWeight.medium,
  },
  countLabel: {
    fontSize: 10,
    color: Colors.textTertiary,
  },
  legend: {
    flexDirection: 'row',
    gap: Spacing.base,
    marginTop: Spacing.xs,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textTertiary,
  },
});
