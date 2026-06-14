import React, { useCallback, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  StatusBar,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows, Layout } from '../../constants/theme';
import { MOCK_HERD_STATS, MOCK_DAILY_ACTIVITY, MOCK_WEEKLY_ALERTS, MOCK_ALERTS, MOCK_ANIMALS } from '../../services/mockData';
import { MetricCard } from '../../components/common/MetricCard';
import { Card } from '../../components/common/Card';
import { SectionHeader } from '../../components/common/SectionHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ProgressBar } from '../../components/common/ProgressBar';
import { LiveIndicator } from '../../components/common/LiveIndicator';
import { AIBadge } from '../../components/common/AIBadge';
import { ActivityChart } from '../../components/dashboard/ActivityChart';
import { AlertsBarChart } from '../../components/dashboard/AlertsBarChart';
import { HerdDistribution } from '../../components/dashboard/HerdDistribution';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const ALERT_SEVERITY_COLOR = {
  low: Colors.info,
  medium: Colors.warning,
  high: Colors.danger,
  critical: Colors.danger,
};

export function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const unreadAlerts = MOCK_ALERTS.filter((a) => !a.isRead);
  const recentAlerts = MOCK_ALERTS.slice(0, 3);
  const recentAnimals = MOCK_ANIMALS.filter((a) => a.status !== 'normal').slice(0, 3);

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View>
          <Text style={styles.greeting}>Bom dia, Carlos</Text>
          <Text style={styles.farmName}>Fazenda Santa Rita</Text>
        </View>
        <View style={styles.headerRight}>
          <LiveIndicator />
          <TouchableOpacity style={styles.notifBtn}>
            <Ionicons name="notifications" size={22} color={Colors.textPrimary} />
            {unreadAlerts.length > 0 && (
              <View style={styles.notifBadge}>
                <Text style={styles.notifBadgeText}>{unreadAlerts.length}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: Layout.tabBarHeight + insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />}
      >
        {/* AI Alert Banner */}
        {recentAnimals.length > 0 && (
          <View style={styles.aiBanner}>
            <View style={styles.aiBannerLeft}>
              <AIBadge label="IA Insight" />
              <Text style={styles.aiBannerText}>
                {recentAnimals[0].name} apresenta comportamento atípico. Verificação recomendada.
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#7C3AED" />
          </View>
        )}

        {/* Primary metrics */}
        <View style={styles.metricsGrid}>
          <MetricCard
            title="Total de Bovinos"
            value={MOCK_HERD_STATS.totalAnimals}
            icon="paw"
            iconColor={Colors.primary}
            iconBg={Colors.primaryGlass}
            trend={{ value: 2.1, label: 'vs mês anterior' }}
            style={styles.metricHalf}
          />
          <MetricCard
            title="Bovinos Ativos"
            value={MOCK_HERD_STATS.activeAnimals}
            icon="radio-button-on"
            iconColor={Colors.success}
            iconBg={Colors.successGlass}
            trend={{ value: 0.5, label: 'vs ontem' }}
            style={styles.metricHalf}
          />
          <MetricCard
            title="Em Alerta"
            value={MOCK_HERD_STATS.alertAnimals}
            icon="warning"
            iconColor={Colors.danger}
            iconBg={Colors.dangerGlass}
            trend={{ value: -1, label: 'vs ontem' }}
            style={styles.metricHalf}
          />
          <MetricCard
            title="Atenção"
            value={MOCK_HERD_STATS.attentionAnimals}
            icon="alert-circle"
            iconColor={Colors.warning}
            iconBg={Colors.warningGlass}
            style={styles.metricHalf}
          />
        </View>

        {/* Efficiency metrics */}
        <Card style={styles.sectionCard}>
          <Text style={styles.cardTitle}>Desempenho Operacional</Text>
          <View style={styles.efficiencyGrid}>
            <View style={styles.efficiencyItem}>
              <Text style={styles.efficiencyValue}>{MOCK_HERD_STATS.activityRate}%</Text>
              <Text style={styles.efficiencyLabel}>Taxa de Atividade</Text>
              <ProgressBar value={MOCK_HERD_STATS.activityRate} color={Colors.primary} height={6} />
            </View>
            <View style={styles.efficiencySep} />
            <View style={styles.efficiencyItem}>
              <Text style={styles.efficiencyValue}>{MOCK_HERD_STATS.monitoringEfficiency}%</Text>
              <Text style={styles.efficiencyLabel}>Eficiência do Monitor.</Text>
              <ProgressBar value={MOCK_HERD_STATS.monitoringEfficiency} color={Colors.secondary} height={6} />
            </View>
            <View style={styles.efficiencySep} />
            <View style={styles.efficiencyItem}>
              <Text style={styles.efficiencyValue}>
                {MOCK_HERD_STATS.activeDevices}/{MOCK_HERD_STATS.totalDevices}
              </Text>
              <Text style={styles.efficiencyLabel}>Dispositivos Online</Text>
              <ProgressBar
                value={MOCK_HERD_STATS.activeDevices}
                max={MOCK_HERD_STATS.totalDevices}
                color={Colors.success}
                height={6}
              />
            </View>
          </View>
        </Card>

        {/* Coverage */}
        <View style={styles.coverageRow}>
          <View style={[styles.coverageCard, { backgroundColor: Colors.primary }]}>
            <Ionicons name="map" size={20} color="rgba(255,255,255,0.8)" />
            <Text style={styles.coverageValue}>{MOCK_HERD_STATS.monitoredAreaKm2} km²</Text>
            <Text style={styles.coverageLabel}>Área Monitorada</Text>
          </View>
          <View style={[styles.coverageCard, { backgroundColor: Colors.secondary }]}>
            <Ionicons name="hardware-chip" size={20} color="rgba(255,255,255,0.8)" />
            <Text style={styles.coverageValue}>{MOCK_HERD_STATS.activeDevices}</Text>
            <Text style={styles.coverageLabel}>Dispositivos IoT</Text>
          </View>
          <View style={[styles.coverageCard, { backgroundColor: '#7C3AED' }]}>
            <Ionicons name="sparkles" size={20} color="rgba(255,255,255,0.8)" />
            <Text style={styles.coverageValue}>IA</Text>
            <Text style={styles.coverageLabel}>Análise Ativa</Text>
          </View>
        </View>

        {/* Activity chart */}
        <SectionHeader title="Atividade do Rebanho" subtitle="Últimas 24 horas" />
        <Card style={styles.sectionCard}>
          <ActivityChart data={MOCK_DAILY_ACTIVITY} />
        </Card>

        {/* Herd distribution */}
        <SectionHeader title="Distribuição do Rebanho" />
        <Card style={styles.sectionCard}>
          <HerdDistribution stats={MOCK_HERD_STATS} />
        </Card>

        {/* Weekly alerts */}
        <SectionHeader title="Histórico de Alertas" subtitle="Últimos 7 dias" />
        <Card style={styles.sectionCard}>
          <AlertsBarChart data={MOCK_WEEKLY_ALERTS} />
        </Card>

        {/* Recent alerts */}
        <SectionHeader
          title="Alertas Recentes"
          action={{ label: 'Ver todos', onPress: () => {} }}
        />
        <View style={styles.alertsList}>
          {recentAlerts.map((alert) => (
            <TouchableOpacity key={alert.id} activeOpacity={0.75}>
              <Card style={styles.alertCard} padding={12}>
                <View style={styles.alertRow}>
                  <View
                    style={[
                      styles.alertIcon,
                      { backgroundColor: `${ALERT_SEVERITY_COLOR[alert.severity]}20` },
                    ]}
                  >
                    <Ionicons
                      name={alert.severity === 'critical' || alert.severity === 'high' ? 'warning' : 'information-circle'}
                      size={18}
                      color={ALERT_SEVERITY_COLOR[alert.severity]}
                    />
                  </View>
                  <View style={styles.alertInfo}>
                    <View style={styles.alertTitleRow}>
                      <Text style={styles.alertTitle} numberOfLines={1}>{alert.message}</Text>
                      {!alert.isRead && <View style={styles.unreadDot} />}
                    </View>
                    <Text style={styles.alertAnimal}>
                      {alert.animalName} {alert.animalTag}
                    </Text>
                    <Text style={styles.alertTime}>
                      {format(new Date(alert.timestamp), "dd/MM • HH:mm", { locale: ptBR })}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={Colors.gray300} />
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        {/* Animals needing attention */}
        <SectionHeader
          title="Animais em Foco"
          subtitle="Requer atenção imediata"
          action={{ label: 'Ver rebanho', onPress: () => {} }}
        />
        <View style={styles.animalsList}>
          {recentAnimals.map((animal) => (
            <Card key={animal.id} style={styles.animalCard} padding={12}>
              <View style={styles.animalRow}>
                <View style={styles.animalAvatar}>
                  <Text style={styles.animalAvatarText}>{animal.name.charAt(0)}</Text>
                </View>
                <View style={styles.animalInfo}>
                  <View style={styles.animalNameRow}>
                    <Text style={styles.animalName}>{animal.name}</Text>
                    <Text style={styles.animalTag}>{animal.tagNumber}</Text>
                  </View>
                  <Text style={styles.animalBreed}>{animal.breed} · {animal.pasture}</Text>
                  <StatusBadge status={animal.status} size="sm" />
                </View>
                <View style={styles.animalMeta}>
                  <Text style={styles.animalSpeed}>{animal.speed.toFixed(1)} km/h</Text>
                  <Ionicons name="navigate" size={12} color={Colors.textTertiary} />
                </View>
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.background,
  },
  greeting: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.fontWeight.medium,
  },
  farmName: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.extrabold,
    color: Colors.textPrimary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.sm,
  },
  notifBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.danger,
  },
  notifBadgeText: { display: 'none' },
  scroll: { flex: 1 },
  content: { gap: Spacing.md, paddingTop: Spacing.xs },

  aiBanner: {
    marginHorizontal: Spacing.base,
    backgroundColor: 'rgba(124,58,237,0.08)',
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: 'rgba(124,58,237,0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  aiBannerLeft: { flex: 1, gap: 4 },
  aiBannerText: {
    fontSize: Typography.fontSize.sm,
    color: '#5B21B6',
    fontWeight: Typography.fontWeight.medium,
    lineHeight: 18,
  },

  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.base,
    gap: Spacing.sm,
  },
  metricHalf: {
    width: '47.5%',
  },

  sectionCard: {
    marginHorizontal: Spacing.base,
  },
  cardTitle: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },

  efficiencyGrid: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  efficiencyItem: {
    flex: 1,
    gap: 4,
  },
  efficiencySep: {
    width: 1,
    backgroundColor: Colors.border,
  },
  efficiencyValue: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.extrabold,
    color: Colors.textPrimary,
  },
  efficiencyLabel: {
    fontSize: 10,
    color: Colors.textTertiary,
    fontWeight: Typography.fontWeight.medium,
    marginBottom: 4,
  },

  coverageRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.base,
    gap: Spacing.sm,
  },
  coverageCard: {
    flex: 1,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    gap: 4,
    ...Shadows.colored(Colors.primary),
  },
  coverageValue: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.extrabold,
    color: Colors.white,
    marginTop: 4,
  },
  coverageLabel: {
    fontSize: Typography.fontSize.xs,
    color: 'rgba(255,255,255,0.75)',
    fontWeight: Typography.fontWeight.medium,
  },

  alertsList: {
    paddingHorizontal: Spacing.base,
    gap: Spacing.xs,
  },
  alertCard: {},
  alertRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  alertIcon: {
    width: 38,
    height: 38,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertInfo: { flex: 1, gap: 2 },
  alertTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  alertTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textPrimary,
    flex: 1,
  },
  unreadDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.secondary,
  },
  alertAnimal: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.fontWeight.medium,
  },
  alertTime: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textTertiary,
  },

  animalsList: {
    paddingHorizontal: Spacing.base,
    gap: Spacing.xs,
  },
  animalCard: {},
  animalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  animalAvatar: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primaryGlass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  animalAvatarText: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
  },
  animalInfo: { flex: 1, gap: 3 },
  animalNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  animalName: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },
  animalTag: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textTertiary,
    fontWeight: Typography.fontWeight.medium,
  },
  animalBreed: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
  },
  animalMeta: {
    alignItems: 'center',
    gap: 2,
  },
  animalSpeed: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },
});
