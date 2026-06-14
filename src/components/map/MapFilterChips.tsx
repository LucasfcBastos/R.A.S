import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { AnimalStatus } from '../../types';
import { Colors, Typography, BorderRadius, Spacing } from '../../constants/theme';

type Filter = 'all' | AnimalStatus;

interface Props {
  active: Filter;
  onChange: (f: Filter) => void;
  counts: Record<Filter, number>;
}

const CHIPS: { key: Filter; label: string; color: string }[] = [
  { key: 'all', label: 'Todos', color: Colors.secondary },
  { key: 'normal', label: 'Normal', color: Colors.success },
  { key: 'attention', label: 'Atenção', color: Colors.warning },
  { key: 'alert', label: 'Alerta', color: Colors.danger },
  { key: 'offline', label: 'Offline', color: Colors.gray500 },
];

export function MapFilterChips({ active, onChange, counts }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {CHIPS.map((chip) => {
        const isActive = active === chip.key;
        return (
          <TouchableOpacity
            key={chip.key}
            onPress={() => onChange(chip.key)}
            style={[styles.chip, isActive && { backgroundColor: chip.color, borderColor: chip.color }]}
            activeOpacity={0.7}
          >
            <Text style={[styles.label, { color: isActive ? Colors.white : chip.color }]}>{chip.label}</Text>
            <View style={[styles.count, { backgroundColor: isActive ? 'rgba(255,255,255,0.25)' : `${chip.color}20` }]}>
              <Text style={[styles.countText, { color: isActive ? Colors.white : chip.color }]}>
                {counts[chip.key] ?? 0}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: Spacing.base,
    gap: Spacing.xs,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    gap: 5,
  },
  label: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semibold,
  },
  count: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: BorderRadius.full,
  },
  countText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.bold,
  },
});
