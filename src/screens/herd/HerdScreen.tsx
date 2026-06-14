import { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Animal, AnimalStatus } from '../../types';
import { MOCK_ANIMALS } from '../../services/mockData';
import { Colors, Typography, Spacing, BorderRadius, Shadows, Layout } from '../../constants/theme';
import { StatusBadge } from '../../components/common/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';

type Filter = 'all' | AnimalStatus | 'lot' | 'pasture';

const FILTER_TABS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'normal', label: 'Normal' },
  { key: 'attention', label: 'Atenção' },
  { key: 'alert', label: 'Alerta' },
  { key: 'offline', label: 'Offline' },
];

const ACTIVITY_COLOR = {
  low: Colors.warning,
  moderate: Colors.primary,
  high: Colors.success,
  resting: Colors.info,
};


function AnimalCard({ animal }: { animal: Animal }) {
  const timeSinceUpdate = Math.floor((Date.now() - new Date(animal.lastUpdate).getTime()) / 60000);

  return (
    <TouchableOpacity activeOpacity={0.75} style={styles.card}>
      <View style={styles.cardContent}>
        {/* Avatar */}
        <View style={[styles.avatar, { backgroundColor: animal.status === 'alert' ? Colors.dangerGlass : animal.status === 'attention' ? Colors.warningGlass : Colors.primaryGlass }]}>
          <Text style={[styles.avatarText, { color: animal.status === 'alert' ? Colors.danger : animal.status === 'attention' ? Colors.warning : Colors.primary }]}>
            {animal.name.charAt(0)}
          </Text>
          {!animal.device.isOnline && (
            <View style={styles.offlineDot} />
          )}
        </View>

        {/* Info */}
        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{animal.name}</Text>
            <Text style={styles.tag}>{animal.tagNumber}</Text>
            <StatusBadge status={animal.status} size="sm" showLabel={false} />
          </View>

          <Text style={styles.breed}>{animal.breed} · {animal.lot}</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="location" size={11} color={Colors.textTertiary} />
              <Text style={styles.metaText} numberOfLines={1}>{animal.pasture}</Text>
            </View>
            <View style={styles.metaDot} />
            <View style={styles.metaItem}>
              <Ionicons name="time" size={11} color={Colors.textTertiary} />
              <Text style={styles.metaText}>{timeSinceUpdate}min atrás</Text>
            </View>
          </View>
        </View>

        {/* Right stats */}
        <View style={styles.rightStats}>
          <View style={[styles.speedPill, { backgroundColor: ACTIVITY_COLOR[animal.activityLevel] + '18' }]}>
            <Text style={[styles.speedText, { color: ACTIVITY_COLOR[animal.activityLevel] }]}>
              {animal.speed.toFixed(1)} km/h
            </Text>
          </View>
          <View style={styles.batteryRow}>
            <Ionicons
              name={animal.device.batteryLevel > 50 ? 'battery-full' : animal.device.batteryLevel > 20 ? 'battery-half' : 'battery-dead'}
              size={13}
              color={animal.device.batteryLevel > 25 ? Colors.success : Colors.danger}
            />
            <Text style={[styles.battText, { color: animal.device.batteryLevel > 25 ? Colors.success : Colors.danger }]}>
              {animal.device.batteryLevel}%
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={Colors.gray300} />
        </View>
      </View>

      {/* Alert bar */}
      {animal.alertCount > 0 && (
        <View style={[styles.alertBar, { backgroundColor: animal.status === 'alert' ? Colors.dangerGlass : Colors.warningGlass }]}>
          <Ionicons name="warning" size={12} color={animal.status === 'alert' ? Colors.danger : Colors.warning} />
          <Text style={[styles.alertBarText, { color: animal.status === 'alert' ? Colors.danger : Colors.warning }]}>
            {animal.alertCount} alerta{animal.alertCount > 1 ? 's' : ''} ativo{animal.alertCount > 1 ? 's' : ''}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

export function HerdScreen() {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let list = MOCK_ANIMALS;
    if (activeFilter !== 'all') {
      list = list.filter((a) => a.status === activeFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.tagNumber.toLowerCase().includes(q) ||
          a.breed.toLowerCase().includes(q) ||
          a.earTagId.toLowerCase().includes(q)
      );
    }
    return list;
  }, [activeFilter, search]);

  const counts = useMemo(
    () => ({
      all: MOCK_ANIMALS.length,
      normal: MOCK_ANIMALS.filter((a) => a.status === 'normal').length,
      attention: MOCK_ANIMALS.filter((a) => a.status === 'attention').length,
      alert: MOCK_ANIMALS.filter((a) => a.status === 'alert').length,
      offline: MOCK_ANIMALS.filter((a) => a.status === 'offline').length,
    }),
    []
  );

  return (
    <View style={[styles.screen]}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View>
          <Text style={styles.headerTitle}>Rebanho</Text>
          <Text style={styles.headerSub}>{MOCK_ANIMALS.length} bovinos cadastrados</Text>
        </View>
        <TouchableOpacity style={styles.sortBtn}>
          <Ionicons name="options" size={20} color={Colors.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={17} color={Colors.textTertiary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por nome, brinco, raça..."
            placeholderTextColor={Colors.textTertiary}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={17} color={Colors.gray400} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter tabs */}
      <View style={styles.filterRow}>
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[styles.filterTab, isActive && styles.filterTabActive]}
              onPress={() => setActiveFilter(tab.key)}
            >
              <Text style={[styles.filterTabText, isActive && styles.filterTabTextActive]}>
                {tab.label}
              </Text>
              <Text style={[styles.filterCount, isActive && styles.filterCountActive]}>
                {counts[tab.key as keyof typeof counts] ?? 0}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Summary row */}
      <View style={styles.summaryRow}>
        <View style={styles.summaryItem}>
          <View style={[styles.summaryDot, { backgroundColor: Colors.danger }]} />
          <Text style={styles.summaryText}>{counts.alert} em alerta</Text>
        </View>
        <View style={styles.summaryItem}>
          <View style={[styles.summaryDot, { backgroundColor: Colors.warning }]} />
          <Text style={styles.summaryText}>{counts.attention} em atenção</Text>
        </View>
        <View style={styles.summaryItem}>
          <View style={[styles.summaryDot, { backgroundColor: Colors.gray400 }]} />
          <Text style={styles.summaryText}>{counts.offline} offline</Text>
        </View>
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <AnimalCard animal={item} />}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: Layout.tabBarHeight + insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="paw"
            title="Nenhum animal encontrado"
            description="Tente ajustar os filtros ou a busca."
          />
        }
        ItemSeparatorComponent={() => <View style={{ height: Spacing.xs }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.background,
  },
  headerTitle: {
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.extrabold,
    color: Colors.textPrimary,
  },
  headerSub: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  sortBtn: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.sm,
    marginTop: 4,
  },

  searchRow: {
    paddingHorizontal: Spacing.base,
    marginBottom: Spacing.sm,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.md,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    gap: Spacing.xs,
    ...Shadows.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: Typography.fontSize.base,
    color: Colors.textPrimary,
  },

  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.base,
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  filterTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 7,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.white,
    gap: 1,
    ...Shadows.sm,
  },
  filterTabActive: {
    backgroundColor: Colors.primary,
  },
  filterTabText: {
    fontSize: 10,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textSecondary,
  },
  filterTabTextActive: {
    color: Colors.white,
  },
  filterCount: {
    fontSize: 12,
    fontWeight: Typography.fontWeight.extrabold,
    color: Colors.textPrimary,
  },
  filterCountActive: {
    color: 'rgba(255,255,255,0.85)',
  },

  summaryRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.base,
    gap: Spacing.base,
    marginBottom: Spacing.sm,
  },
  summaryItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  summaryDot: { width: 7, height: 7, borderRadius: 4 },
  summaryText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textTertiary,
    fontWeight: Typography.fontWeight.medium,
  },

  list: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.xs,
  },

  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    ...Shadows.md,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    padding: Spacing.md,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    position: 'relative',
  },
  avatarText: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.extrabold,
  },
  offlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.gray400,
    borderWidth: 1.5,
    borderColor: Colors.white,
  },
  info: { flex: 1, gap: 3 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  name: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },
  tag: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textTertiary,
    fontWeight: Typography.fontWeight.medium,
  },
  breed: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
  },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  metaText: {
    fontSize: 11,
    color: Colors.textTertiary,
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: Colors.gray300,
  },

  rightStats: {
    alignItems: 'flex-end',
    gap: 5,
  },
  speedPill: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  speedText: {
    fontSize: 11,
    fontWeight: Typography.fontWeight.bold,
  },
  batteryRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  battText: { fontSize: 11, fontWeight: Typography.fontWeight.semibold },

  alertBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
  },
  alertBarText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.semibold,
  },
});
