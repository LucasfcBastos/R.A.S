import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_HERD_STATS, MOCK_WEEKLY_ALERTS, MOCK_DAILY_ACTIVITY } from '../../services/mockData';
import { Colors, Typography, Spacing, BorderRadius, Shadows, Layout } from '../../constants/theme';
import { Card } from '../../components/common/Card';
import { ProgressBar } from '../../components/common/ProgressBar';
import { AIBadge } from '../../components/common/AIBadge';
import { ActivityChart } from '../../components/dashboard/ActivityChart';
import { AlertsBarChart } from '../../components/dashboard/AlertsBarChart';

type Period = 'day' | 'week' | 'month';

const PERIOD_LABELS: Record<Period, string> = {
  day: 'Hoje',
  week: 'Esta Semana',
  month: 'Este Mês',
};

const KPI_DATA = {
  day: { movement: 4.2, alerts: 2, coverage: 94.2, activity: 88.4 },
  week: { movement: 28.7, alerts: 12, coverage: 97.8, activity: 91.2 },
  month: { movement: 112.4, alerts: 47, coverage: 98.1, activity: 93.1 },
};

const AI_RECOMMENDATIONS = [
  {
    id: 'r1',
    title: 'Rotação de Pastagem',
    description: 'A Pastagem Norte apresenta alta concentração. Recomenda-se rotação em 5 dias para evitar sobrepastejo.',
    icon: 'leaf',
    priority: 'medium' as const,
    confidence: 0.87,
  },
  {
    id: 'r2',
    title: 'Manutenção Preventiva',
    description: '3 dispositivos com bateria abaixo de 40%. Recarga recomendada nas próximas 24h.',
    icon: 'battery-charging',
    priority: 'high' as const,
    confidence: 0.95,
  },
  {
    id: 'r3',
    title: 'Padrão de Comportamento',
    description: 'Rebanho apresentou atividade 12% abaixo da média nos últimos 3 dias. Verificar qualidade da pastagem.',
    icon: 'analytics',
    priority: 'medium' as const,
    confidence: 0.79,
  },
];

const REPORT_CARDS = [
  {
    id: 'rc1',
    title: 'Relatório de Movimentação',
    desc: 'Histórico de rotas e distâncias percorridas',
    icon: 'footsteps',
    color: Colors.primary,
    bg: Colors.primaryGlass,
  },
  {
    id: 'rc2',
    title: 'Relatório de Alertas',
    desc: 'Histórico e tendências de alertas',
    icon: 'warning',
    color: Colors.danger,
    bg: Colors.dangerGlass,
  },
  {
    id: 'rc3',
    title: 'Cobertura do Monitoramento',
    desc: 'Análise de cobertura IoT e conectividade',
    icon: 'wifi',
    color: Colors.secondary,
    bg: Colors.secondaryGlass,
  },
  {
    id: 'rc4',
    title: 'Desempenho do Rebanho',
    desc: 'Indicadores de saúde e comportamento',
    icon: 'bar-chart',
    color: '#7C3AED',
    bg: 'rgba(124,58,237,0.1)',
  },
  {
    id: 'rc5',
    title: 'Relatório de Saúde',
    desc: 'Anomalias de temperatura e comportamento',
    icon: 'heart',
    color: '#E91E63',
    bg: 'rgba(233,30,99,0.1)',
  },
  {
    id: 'rc6',
    title: 'Eficiência Operacional',
    desc: 'KPIs e métricas de fazenda',
    icon: 'speedometer',
    color: Colors.warning,
    bg: Colors.warningGlass,
  },
];

export function ReportsScreen() {
  const insets = useSafeAreaInsets();
  const [period, setPeriod] = useState<Period>('week');
  const kpi = KPI_DATA[period];

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 8, paddingBottom: Layout.tabBarHeight + insets.bottom + 24 }]}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Relatórios</Text>
            <Text style={styles.subtitle}>Análises e indicadores</Text>
          </View>
          <TouchableOpacity style={styles.exportBtn}>
            <Ionicons name="share-outline" size={18} color={Colors.primary} />
            <Text style={styles.exportText}>Exportar</Text>
          </TouchableOpacity>
        </View>

        {/* Period selector */}
        <View style={styles.periodRow}>
          {(Object.keys(PERIOD_LABELS) as Period[]).map((p) => (
            <TouchableOpacity
              key={p}
              style={[styles.periodBtn, period === p && styles.periodBtnActive]}
              onPress={() => setPeriod(p)}
            >
              <Text style={[styles.periodText, period === p && styles.periodTextActive]}>
                {PERIOD_LABELS[p]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* KPI Cards */}
        <View style={styles.kpiGrid}>
          <Card style={styles.kpiCard} padding={14}>
            <View style={styles.kpiIconRow}>
              <View style={[styles.kpiIcon, { backgroundColor: Colors.primaryGlass }]}>
                <Ionicons name="navigate" size={16} color={Colors.primary} />
              </View>
              <Text style={[styles.kpiDelta, { color: Colors.success }]}>+3.2%</Text>
            </View>
            <Text style={styles.kpiValue}>{kpi.movement} km</Text>
            <Text style={styles.kpiLabel}>Distância Total</Text>
          </Card>

          <Card style={styles.kpiCard} padding={14}>
            <View style={styles.kpiIconRow}>
              <View style={[styles.kpiIcon, { backgroundColor: Colors.dangerGlass }]}>
                <Ionicons name="warning" size={16} color={Colors.danger} />
              </View>
              <Text style={[styles.kpiDelta, { color: Colors.danger }]}>-8%</Text>
            </View>
            <Text style={styles.kpiValue}>{kpi.alerts}</Text>
            <Text style={styles.kpiLabel}>Alertas Gerados</Text>
          </Card>

          <Card style={styles.kpiCard} padding={14}>
            <View style={styles.kpiIconRow}>
              <View style={[styles.kpiIcon, { backgroundColor: Colors.secondaryGlass }]}>
                <Ionicons name="wifi" size={16} color={Colors.secondary} />
              </View>
              <Text style={[styles.kpiDelta, { color: Colors.success }]}>+0.5%</Text>
            </View>
            <Text style={styles.kpiValue}>{kpi.coverage}%</Text>
            <Text style={styles.kpiLabel}>Cobertura IoT</Text>
          </Card>

          <Card style={styles.kpiCard} padding={14}>
            <View style={styles.kpiIconRow}>
              <View style={[styles.kpiIcon, { backgroundColor: 'rgba(124,58,237,0.1)' }]}>
                <Ionicons name="fitness" size={16} color="#7C3AED" />
              </View>
              <Text style={[styles.kpiDelta, { color: Colors.success }]}>+1.2%</Text>
            </View>
            <Text style={styles.kpiValue}>{kpi.activity}%</Text>
            <Text style={styles.kpiLabel}>Índice Atividade</Text>
          </Card>
        </View>

        {/* Activity chart */}
        <Text style={styles.sectionTitle}>Atividade do Rebanho</Text>
        <Card style={styles.chartCard}>
          <ActivityChart data={MOCK_DAILY_ACTIVITY} title="Animais ativos por hora" />
        </Card>

        {/* Alerts chart */}
        <Text style={styles.sectionTitle}>Histórico de Alertas</Text>
        <Card style={styles.chartCard}>
          <AlertsBarChart data={MOCK_WEEKLY_ALERTS} />
        </Card>

        {/* Performance metrics */}
        <Text style={styles.sectionTitle}>Métricas de Desempenho</Text>
        <Card style={styles.perfCard}>
          <View style={styles.perfList}>
            {[
              { label: 'Taxa de Monitoramento', value: 97.8, color: Colors.primary },
              { label: 'Uptime dos Dispositivos', value: 94.6, color: Colors.secondary },
              { label: 'Taxa de Comunicação', value: 91.2, color: Colors.success },
              { label: 'Precisão do GPS', value: 88.4, color: '#7C3AED' },
              { label: 'Eficiência de Bateria', value: 76.3, color: Colors.warning },
            ].map((metric) => (
              <View key={metric.label} style={styles.perfItem}>
                <View style={styles.perfLabelRow}>
                  <Text style={styles.perfLabel}>{metric.label}</Text>
                  <Text style={[styles.perfValue, { color: metric.color }]}>{metric.value}%</Text>
                </View>
                <ProgressBar value={metric.value} color={metric.color} height={7} />
              </View>
            ))}
          </View>
        </Card>

        {/* AI Recommendations */}
        <View style={styles.aiHeader}>
          <Text style={styles.sectionTitle}>Recomendações de IA</Text>
          <AIBadge />
        </View>
        {AI_RECOMMENDATIONS.map((rec) => (
          <TouchableOpacity key={rec.id} activeOpacity={0.75}>
            <Card style={styles.recCard} padding={14}>
              <View style={styles.recRow}>
                <View style={[styles.recIcon, {
                  backgroundColor: rec.priority === 'high' ? Colors.dangerGlass : rec.priority === 'medium' ? Colors.warningGlass : Colors.infoGlass,
                }]}>
                  <Ionicons
                    name={rec.icon as any}
                    size={20}
                    color={rec.priority === 'high' ? Colors.danger : rec.priority === 'medium' ? Colors.warning : Colors.info}
                  />
                </View>
                <View style={styles.recContent}>
                  <Text style={styles.recTitle}>{rec.title}</Text>
                  <Text style={styles.recDesc}>{rec.description}</Text>
                  <View style={styles.recMeta}>
                    <View style={[styles.priorityPill, {
                      backgroundColor: rec.priority === 'high' ? Colors.dangerGlass : rec.priority === 'medium' ? Colors.warningGlass : Colors.infoGlass,
                    }]}>
                      <Text style={[styles.priorityText, {
                        color: rec.priority === 'high' ? Colors.danger : rec.priority === 'medium' ? Colors.warning : Colors.info,
                      }]}>
                        {rec.priority === 'high' ? 'Alta prioridade' : rec.priority === 'medium' ? 'Média prioridade' : 'Baixa prioridade'}
                      </Text>
                    </View>
                    <Text style={styles.confText}>Confiança: {Math.round(rec.confidence * 100)}%</Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={16} color={Colors.gray300} style={{ alignSelf: 'center' }} />
              </View>
            </Card>
          </TouchableOpacity>
        ))}

        {/* Report templates */}
        <Text style={styles.sectionTitle}>Gerar Relatório</Text>
        <View style={styles.reportGrid}>
          {REPORT_CARDS.map((rc) => (
            <TouchableOpacity key={rc.id} style={styles.reportCard} activeOpacity={0.75}>
              <View style={[styles.reportIcon, { backgroundColor: rc.bg }]}>
                <Ionicons name={rc.icon as any} size={22} color={rc.color} />
              </View>
              <Text style={styles.reportTitle}>{rc.title}</Text>
              <Text style={styles.reportDesc}>{rc.desc}</Text>
              <View style={styles.reportAction}>
                <Text style={[styles.reportActionText, { color: rc.color }]}>Gerar</Text>
                <Ionicons name="arrow-forward" size={13} color={rc.color} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  content: { gap: Spacing.md, paddingHorizontal: Spacing.base },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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
  exportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderRadius: BorderRadius.xl,
    marginTop: 4,
    ...Shadows.sm,
  },
  exportText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.primary,
    fontWeight: Typography.fontWeight.semibold,
  },

  periodRow: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: 4,
    gap: 4,
    ...Shadows.sm,
  },
  periodBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
  },
  periodBtnActive: { backgroundColor: Colors.primary },
  periodText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textSecondary,
  },
  periodTextActive: { color: Colors.white },

  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  kpiCard: { width: '47.5%' },
  kpiIconRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.xs },
  kpiIcon: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kpiDelta: { fontSize: Typography.fontSize.xs, fontWeight: Typography.fontWeight.bold },
  kpiValue: {
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.extrabold,
    color: Colors.textPrimary,
  },
  kpiLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textTertiary,
    fontWeight: Typography.fontWeight.medium,
    marginTop: 2,
  },

  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },
  chartCard: {},
  perfCard: {},
  perfList: { gap: Spacing.md },
  perfItem: { gap: 6 },
  perfLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  perfLabel: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.fontWeight.medium,
  },
  perfValue: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
  },

  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  recCard: { marginBottom: 0 },
  recRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  recIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  recContent: { flex: 1, gap: 4 },
  recTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },
  recDesc: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  recMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: 2,
  },
  priorityPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: Typography.fontWeight.bold,
  },
  confText: {
    fontSize: 10,
    color: Colors.textTertiary,
  },

  reportGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  reportCard: {
    width: '47.5%',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    gap: 6,
    ...Shadows.md,
  },
  reportIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  reportTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
    lineHeight: 16,
  },
  reportDesc: {
    fontSize: 11,
    color: Colors.textTertiary,
    lineHeight: 15,
  },
  reportAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 2,
  },
  reportActionText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.bold,
  },
});
