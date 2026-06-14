import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { DailyActivity } from '../../types';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';

const WIDTH = Dimensions.get('window').width - 64;
const CHART_H = 80;
const BAR_MAX_H = 60;

interface Props {
  data: DailyActivity[];
  title?: string;
}

export function ActivityChart({ data, title = 'Atividade nas últimas 24h' }: Props) {
  const maxActive = Math.max(...data.map((d) => d.activeCount), 1);
  // Show every 4 hours
  const labeled = data.filter((_, i) => i % 4 === 0);

  return (
    <View style={styles.container}>
      {title && <Text style={styles.title}>{title}</Text>}
      <View style={styles.chart}>
        {data.map((point, i) => {
          const h = (point.activeCount / maxActive) * BAR_MAX_H;
          const isDay = point.hour >= 6 && point.hour <= 20;
          return (
            <View key={i} style={styles.barWrapper}>
              <View
                style={[
                  styles.bar,
                  {
                    height: Math.max(h, 2),
                    backgroundColor: isDay ? Colors.primary : Colors.gray200,
                    borderRadius: 3,
                  },
                ]}
              />
            </View>
          );
        })}
      </View>
      <View style={styles.labels}>
        {[0, 4, 8, 12, 16, 20].map((h) => (
          <Text key={h} style={styles.labelText}>{`${h}h`}</Text>
        ))}
      </View>
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: Colors.primary }]} />
          <Text style={styles.legendText}>Diurno</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: Colors.gray200 }]} />
          <Text style={styles.legendText}>Noturno</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.xs },
  title: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: CHART_H,
    gap: 2,
  },
  barWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    height: CHART_H,
  },
  bar: {},
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  labelText: {
    fontSize: 10,
    color: Colors.textTertiary,
  },
  legend: {
    flexDirection: 'row',
    gap: Spacing.base,
    marginTop: 2,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textTertiary,
  },
});
