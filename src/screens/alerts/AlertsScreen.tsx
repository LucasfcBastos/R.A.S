import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { format, formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Alert, AlertSeverity, AlertType } from '../../types';
import { MOCK_ALERTS } from '../../services/mockData';
import { Colors, Typography, Spacing, BorderRadius, Shadows, Layout } from '../../constants/theme';
import { EmptyState } from '../../components/common/EmptyState';

type FilterTab = 'all' | 'unread' | 'critical' | 'resolved';

const SEVERITY_CONFIG: Record<AlertSeverity, { color: string; bg: string; label: string; icon: keyof typeof Ionicons.glyphMap }> = {
  critical: { color: Colors.danger, bg: Colors.dangerGlass, label: 'Crítico', icon: 'alert-circle' },
  high: { color: '#E64A19', bg: 'rgba(230,74,25,0.12)', label: 'Alto', icon: 'warning' },
  medium: { color: Colors.warning, bg: Colors.warningGlass, label: 'Médio', icon: 'information-circle' },
  low: { color: Colors.info, bg: Colors.infoGlass, label: 'Baixo', icon: 'information-circle-outline' },
};

const TYPE_LABELS: Record<AlertType, string> = {
  geofence_exit: 'Saída da Cerca Virtual',
  device_offline: 'Dispositivo Offline',
  suspicious_movement: 'Movimentação Suspeita',
  abnormal_behavior: 'Comportamento Anormal',
  excessive_stay: 'Permanência Excessiva',
  possible_theft: 'Possível Roubo',
  low_battery: 'Bateria Baixa',
  sensor_failure: 'Falha de Sensor',
  health_anomaly: 'Anomalia de Saúde',
};

function AlertCard({ alert, onPress }: { alert: Alert; onPress: () => void }) {
  const cfg = SEVERITY_CONFIG[alert.severity];
  const timeAgo = formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true, locale: ptBR });

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.75}>
      <View style={[styles.card, !alert.isRead && styles.cardUnread, alert.severity === 'critical' && styles.cardCritical]}>
        {/* Severity stripe */}
        <View style={[styles.stripe, { backgroundColor: cfg.color }]} />

        <View style={styles.cardInner}>
          {/* Icon */}
          <View style={[styles.iconBox, { backgroundColor: cfg.bg }]}>
            <Ionicons name={cfg.icon} size={20} color={cfg.color} />
          </View>

          {/* Content */}
          <View style={styles.cardContent}>
            <View style={styles.cardTop}>
              <View style={[styles.severityPill, { backgroundColor: cfg.bg }]}>
                <Text style={[styles.severityText, { color: cfg.color }]}>{cfg.label}</Text>
              </View>
              {!alert.isRead && <View style={styles.unreadDot} />}
              {alert.isResolved && (
                <View style={styles.resolvedPill}>
                  <Ionicons name="checkmark-circle" size={11} color={Colors.success} />
                  <Text style={styles.resolvedText}>Resolvido</Text>
                </View>
              )}
            </View>

            <Text style={styles.message}>{alert.message}</Text>
            <Text style={styles.typeLabel}>{TYPE_LABELS[alert.type]}</Text>

            <View style={styles.metaRow}>
              <View style={styles.animalPill}>
                <Ionicons name="paw" size={11} color={Colors.primary} />
                <Text style={styles.animalText}>{alert.animalName} {alert.animalTag}</Text>
              </View>
              <Text style={styles.timeText}>{timeAgo}</Text>
            </View>
          </View>

          <Ionicons name="chevron-forward" size={16} color={Colors.gray300} style={{ alignSelf: 'center' }} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

export function AlertsScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const filtered = useMemo(() => {
    switch (activeTab) {
      case 'unread': return MOCK_ALERTS.filter((a) => !a.isRead);
      case 'critical': return MOCK_ALERTS.filter((a) => a.severity === 'critical' || a.severity === 'high');
      case 'resolved': return MOCK_ALERTS.filter((a) => a.isResolved);
      default: return MOCK_ALERTS;
    }
  }, [activeTab]);

  const unreadCount = MOCK_ALERTS.filter((a) => !a.isRead).length;
  const criticalCount = MOCK_ALERTS.filter((a) => a.severity === 'critical' || a.severity === 'high').length;

  const TABS: { key: FilterTab; label: string; count?: number }[] = [
    { key: 'all', label: 'Todos', count: MOCK_ALERTS.length },
    { key: 'unread', label: 'Não lidos', count: unreadCount },
    { key: 'critical', label: 'Críticos', count: criticalCount },
    { key: 'resolved', label: 'Resolvidos' },
  ];

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View>
          <Text style={styles.title}>Central de Alertas</Text>
          <Text style={styles.subtitle}>
            {unreadCount > 0 ? `${unreadCount} alerta${unreadCount > 1 ? 's' : ''} não lido${unreadCount > 1 ? 's' : ''}` : 'Todos os alertas lidos'}
          </Text>
        </View>
        <TouchableOpacity style={styles.headerBtn}>
          <Ionicons name="checkmark-done" size={20} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Critical banner */}
      {criticalCount > 0 && (
        <View style={styles.criticalBanner}>
          <View style={styles.criticalLeft}>
            <Ionicons name="alert-circle" size={20} color={Colors.danger} />
            <View>
              <Text style={styles.criticalTitle}>{criticalCount} alerta{criticalCount > 1 ? 's' : ''} crítico{criticalCount > 1 ? 's' : ''}</Text>
              <Text style={styles.criticalSub}>Requer atenção imediata</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.criticalBtn} onPress={() => setActiveTab('critical')}>
            <Text style={styles.criticalBtnText}>Ver</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Tabs */}
      <View style={styles.tabsRow}>
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tab, isActive && styles.tabActive]}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text style={[styles.tabText, isActive && styles.tabTextActive]}>{tab.label}</Text>
              {tab.count != null && tab.count > 0 && (
                <View style={[styles.tabBadge, { backgroundColor: isActive ? 'rgba(255,255,255,0.3)' : Colors.gray100 }]}>
                  <Text style={[styles.tabBadgeText, { color: isActive ? Colors.white : Colors.textSecondary }]}>
                    {tab.count}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <AlertCard alert={item} onPress={() => {}} />}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: Layout.tabBarHeight + insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="notifications-off"
            title="Nenhum alerta"
            description="Tudo sob controle por aqui."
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
  },
  title: {
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.extrabold,
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.sm,
    marginTop: 4,
  },

  criticalBanner: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.sm,
    backgroundColor: Colors.dangerLight,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(198,40,40,0.2)',
  },
  criticalLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, flex: 1 },
  criticalTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.danger,
  },
  criticalSub: {
    fontSize: Typography.fontSize.xs,
    color: Colors.danger,
    opacity: 0.75,
  },
  criticalBtn: {
    backgroundColor: Colors.danger,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: BorderRadius.lg,
  },
  criticalBtnText: {
    color: Colors.white,
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
  },

  tabsRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.base,
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 8,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.white,
    gap: 4,
    ...Shadows.sm,
  },
  tabActive: { backgroundColor: Colors.primary },
  tabText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textSecondary,
  },
  tabTextActive: { color: Colors.white },
  tabBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: BorderRadius.full,
  },
  tabBadgeText: {
    fontSize: 10,
    fontWeight: Typography.fontWeight.bold,
  },

  list: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.xs,
  },

  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    flexDirection: 'row',
    ...Shadows.md,
  },
  cardUnread: {
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardCritical: {
    ...Shadows.colored(Colors.danger),
  },
  stripe: {
    width: 4,
    alignSelf: 'stretch',
  },
  cardInner: {
    flex: 1,
    flexDirection: 'row',
    padding: Spacing.md,
    gap: Spacing.sm,
    alignItems: 'flex-start',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  cardContent: { flex: 1, gap: 4 },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  severityPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  severityText: {
    fontSize: 10,
    fontWeight: Typography.fontWeight.bold,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  unreadDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.secondary,
  },
  resolvedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.successLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  resolvedText: {
    fontSize: 10,
    color: Colors.success,
    fontWeight: '600',
  },

  message: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
    lineHeight: 18,
  },
  typeLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  animalPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.primaryGlass,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  animalText: {
    fontSize: 11,
    color: Colors.primary,
    fontWeight: Typography.fontWeight.semibold,
  },
  timeText: {
    fontSize: 11,
    color: Colors.textTertiary,
  },
});
