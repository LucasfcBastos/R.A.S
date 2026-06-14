import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  StatusBar,
} from 'react-native';
import MapView, { Polygon, Marker, PROVIDER_GOOGLE, MapType } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';

import { Animal, AnimalStatus } from '../../types';
import { MOCK_ANIMALS, MOCK_FARM } from '../../services/mockData';
import { Colors, Typography, Spacing, BorderRadius, Shadows, Layout } from '../../constants/theme';

import { AnimalMarker } from '../../components/map/AnimalMarker';
import { MapLegend } from '../../components/map/MapLegend';
import { MapFilterChips } from '../../components/map/MapFilterChips';
import { LiveIndicator } from '../../components/common/LiveIndicator';
import { AnimalDetailSheet } from './AnimalDetailSheet';

type Filter = 'all' | AnimalStatus;

const ZONE_COLORS: Record<string, { stroke: string; fill: string }> = {
  farm_boundary: { stroke: Colors.primary, fill: 'rgba(46,125,50,0.04)' },
  pasture: { stroke: Colors.primaryLight, fill: Colors.pastureFill },
  corral: { stroke: Colors.warning, fill: 'rgba(245,127,23,0.1)' },
  water_source: { stroke: Colors.secondary, fill: Colors.waterFill },
  restricted: { stroke: Colors.danger, fill: Colors.restrictedFill },
};

export function MapScreen() {
  const insets = useSafeAreaInsets();
  const mapRef = useRef<MapView>(null);
  const bottomSheetRef = useRef<BottomSheet>(null);

  const [animals, setAnimals] = useState<Animal[]>(MOCK_ANIMALS);
  const [filter, setFilter] = useState<Filter>('all');
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [mapType, setMapType] = useState<MapType>('satellite');
  const [showLegend, setShowLegend] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimals((prev) =>
        prev.map((a) => {
          if (!a.device.isOnline) return a;
          const jitter = 0.00008;
          return {
            ...a,
            location: {
              ...a.location,
              latitude: a.location.latitude + (Math.random() - 0.5) * jitter,
              longitude: a.location.longitude + (Math.random() - 0.5) * jitter,
              timestamp: new Date().toISOString(),
            },
            speed: Math.max(0, a.speed + (Math.random() - 0.5) * 0.4),
            lastUpdate: new Date().toISOString(),
          };
        })
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredAnimals = useMemo(
    () => (filter === 'all' ? animals : animals.filter((a) => a.status === filter)),
    [animals, filter]
  );

  const counts: Record<Filter, number> = useMemo(
    () => ({
      all: animals.length,
      normal: animals.filter((a) => a.status === 'normal').length,
      attention: animals.filter((a) => a.status === 'attention').length,
      alert: animals.filter((a) => a.status === 'alert').length,
      offline: animals.filter((a) => a.status === 'offline').length,
    }),
    [animals]
  );

  const onMarkerPress = useCallback((animal: Animal) => {
    setSelectedAnimal(animal);
    bottomSheetRef.current?.expand();
    mapRef.current?.animateToRegion(
      {
        latitude: animal.location.latitude,
        longitude: animal.location.longitude,
        latitudeDelta: 0.008,
        longitudeDelta: 0.008,
      },
      400
    );
  }, []);

  const onSheetClose = useCallback(() => {
    setSelectedAnimal(null);
    bottomSheetRef.current?.close();
  }, []);

  const centerOnHerd = useCallback(() => {
    const lats = animals.map((a) => a.location.latitude);
    const lngs = animals.map((a) => a.location.longitude);
    const midLat = (Math.min(...lats) + Math.max(...lats)) / 2;
    const midLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;
    mapRef.current?.animateToRegion(
      { latitude: midLat, longitude: midLng, latitudeDelta: 0.035, longitudeDelta: 0.035 },
      600
    );
  }, [animals]);

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />

      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_GOOGLE}
        mapType={mapType}
        initialRegion={{
          latitude: MOCK_FARM.location.latitude,
          longitude: MOCK_FARM.location.longitude,
          latitudeDelta: 0.04,
          longitudeDelta: 0.04,
        }}
        showsUserLocation
        showsCompass={false}
        showsScale
      >
        {MOCK_FARM.zones.map((zone) => {
          const zoneStyle = ZONE_COLORS[zone.type] ?? ZONE_COLORS.farm_boundary;
          return (
            <Polygon
              key={zone.id}
              coordinates={zone.coordinates.map((c) => ({
                latitude: c.latitude,
                longitude: c.longitude,
              }))}
              strokeColor={zoneStyle.stroke}
              fillColor={zoneStyle.fill}
              strokeWidth={zone.type === 'farm_boundary' ? 2.5 : 1.5}
              lineDashPattern={zone.type === 'farm_boundary' ? undefined : [6, 4]}
            />
          );
        })}

        {filteredAnimals.map((animal) => (
          <Marker
            key={animal.id}
            coordinate={{
              latitude: animal.location.latitude,
              longitude: animal.location.longitude,
            }}
            tracksViewChanges={false}
            anchor={{ x: 0.5, y: 1 }}
          >
            <AnimalMarker
              animal={animal}
              onPress={onMarkerPress}
              isSelected={selectedAnimal?.id === animal.id}
            />
          </Marker>
        ))}
      </MapView>

      {/* Top overlay */}
      <View style={[styles.topOverlay, { paddingTop: insets.top + 8 }]}>
        <View style={styles.topRow}>
          <View style={styles.topLeft}>
            <LiveIndicator />
            <View style={styles.updatePill}>
              <Ionicons name="sync" size={11} color={Colors.textSecondary} />
              <Text style={styles.updateText}>Atualizado agora</Text>
            </View>
          </View>
          <View style={styles.topRight}>
            <TouchableOpacity
              style={styles.mapTypeBtn}
              onPress={() => {
                const types: MapType[] = ['satellite', 'standard', 'hybrid'];
                const curr = types.indexOf(mapType);
                setMapType(types[(curr + 1) % types.length]);
              }}
            >
              <Ionicons name="layers" size={18} color={Colors.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.mapTypeBtn} onPress={() => setShowLegend((v) => !v)}>
              <Ionicons name="information-circle" size={18} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        <MapFilterChips active={filter} onChange={setFilter} counts={counts} />
      </View>

      {/* Right FABs */}
      <View style={[styles.fabStack, { top: insets.top + 120 }]}>
        <TouchableOpacity style={styles.fab} onPress={centerOnHerd}>
          <Ionicons name="locate" size={20} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {showLegend && (
        <View style={[styles.legendPos, { bottom: Layout.tabBarHeight + insets.bottom + 100 }]}>
          <MapLegend />
        </View>
      )}

      {/* Stats pill */}
      <View style={[styles.statsPill, { bottom: Layout.tabBarHeight + insets.bottom + 20 }]}>
        <View style={styles.statsItem}>
          <Text style={styles.statsValue}>{counts.all}</Text>
          <Text style={styles.statsLabel}>Total</Text>
        </View>
        <View style={styles.statsSep} />
        <View style={styles.statsItem}>
          <Text style={[styles.statsValue, { color: Colors.success }]}>{counts.normal}</Text>
          <Text style={styles.statsLabel}>Normal</Text>
        </View>
        <View style={styles.statsSep} />
        <View style={styles.statsItem}>
          <Text style={[styles.statsValue, { color: Colors.warning }]}>{counts.attention}</Text>
          <Text style={styles.statsLabel}>Atenção</Text>
        </View>
        <View style={styles.statsSep} />
        <View style={styles.statsItem}>
          <Text style={[styles.statsValue, { color: Colors.danger }]}>{counts.alert}</Text>
          <Text style={styles.statsLabel}>Alerta</Text>
        </View>
      </View>

      {/* Animal detail bottom sheet */}
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={['55%', '85%']}
        enablePanDownToClose
        onClose={onSheetClose}
        backgroundStyle={styles.sheetBg}
        handleIndicatorStyle={styles.sheetHandle}
      >
        <BottomSheetView style={styles.sheetContent}>
          {selectedAnimal && (
            <AnimalDetailSheet animal={selectedAnimal} onClose={onSheetClose} />
          )}
        </BottomSheetView>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },

  topOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    gap: Spacing.sm,
    paddingBottom: Spacing.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
  },
  topLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  topRight: { flexDirection: 'row', gap: Spacing.xs },

  updatePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    gap: 4,
    ...Shadows.sm,
  },
  updateText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.fontWeight.medium,
  },

  mapTypeBtn: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.sm,
  },

  fabStack: {
    position: 'absolute',
    right: Spacing.base,
    gap: Spacing.sm,
  },
  fab: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.md,
  },

  legendPos: {
    position: 'absolute',
    left: Spacing.base,
  },

  statsPill: {
    position: 'absolute',
    alignSelf: 'center',
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    gap: Spacing.base,
    ...Shadows.lg,
  },
  statsItem: { alignItems: 'center' },
  statsValue: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.extrabold,
    color: Colors.textPrimary,
  },
  statsLabel: {
    fontSize: 10,
    color: Colors.textTertiary,
    fontWeight: Typography.fontWeight.medium,
  },
  statsSep: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: 2,
  },

  sheetBg: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: BorderRadius['3xl'],
    borderTopRightRadius: BorderRadius['3xl'],
  },
  sheetHandle: {
    backgroundColor: Colors.gray300,
    width: 40,
  },
  sheetContent: { flex: 1 },
});
