import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { Animal } from '../../types';
import { Colors, Typography, BorderRadius, Shadows } from '../../constants/theme';

interface Props {
  animal: Animal;
  onPress: (animal: Animal) => void;
  isSelected?: boolean;
}

const STATUS_COLORS = {
  normal: Colors.success,
  attention: Colors.warning,
  alert: Colors.danger,
  offline: Colors.gray400,
};

export function AnimalMarker({ animal, onPress, isSelected = false }: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (animal.status === 'alert') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.4, duration: 600, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
        ])
      ).start();
    }
  }, [animal.status]);

  useEffect(() => {
    Animated.spring(scale, {
      toValue: isSelected ? 1.2 : 1,
      useNativeDriver: true,
      damping: 12,
      stiffness: 200,
    }).start();
  }, [isSelected]);

  const color = STATUS_COLORS[animal.status];

  return (
    <TouchableOpacity onPress={() => onPress(animal)} activeOpacity={0.8}>
      <Animated.View style={{ transform: [{ scale }], alignItems: 'center' }}>
        {animal.status === 'alert' && (
          <Animated.View
            style={[
              styles.pulse,
              { borderColor: color, transform: [{ scale: pulseAnim }], opacity: pulseAnim.interpolate({ inputRange: [1, 1.4], outputRange: [0.6, 0] }) },
            ]}
          />
        )}
        <View style={[styles.marker, { borderColor: color }, isSelected && styles.selected, Shadows.md]}>
          <View style={[styles.dot, { backgroundColor: color }]} />
          <Text style={styles.tag}>{animal.tagNumber}</Text>
        </View>
        <View style={[styles.tail, { borderTopColor: isSelected ? Colors.primary : color }]} />
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pulse: {
    position: 'absolute',
    top: -6,
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    zIndex: -1,
  },
  marker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    gap: 5,
  },
  selected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryGlass,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  tag: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },
  tail: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginTop: -1,
  },
});
