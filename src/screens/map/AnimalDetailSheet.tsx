import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Animal } from '../../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ProgressBar } from '../../components/common/ProgressBar';
import { AIBadge } from '../../components/common/AIBadge';

interface Props {
  animal: Animal;
  onClose: () => void;
}

const ACTIVITY_LABELS = {
  low: 'Baixa',
  moderate: 'Moderada',
  high: 'Alta',
  resting: 'Descansando',
};

const ACTIVITY_COLORS = {
  low: Colors.warning,
  moderate: Colors.primary,
  high: Colors.success,
  resting: Colors.info,
};

export function AnimalDetailSheet({ animal, onClose }: Props) {
  const batteryColor =
    animal.device.batteryLevel > 60
      ? Colors.success
      : animal.device.batteryLevel > 25
      ? Colors.warning
      : Colors.danger;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{animal.name.charAt(0)}</Text>
        </View>
        <View style={styles.headerInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{animal.name}</Text>
            <Text style={styles.tag}>{animal.tagNumber}</Text>
          </View>
          <Text style={styles.breed}>{animal.breed} · {animal.gender === 'male' ? 'Macho' : 'Fêmea'}</Text>
          <View style={styles.statusRow}>
            <StatusBadge status={animal.status} size="md" />
            {!animal.device.isOnline && (
              <View style={styles.offlinePill}>
                <Ionicons name="cloud-offline" size={11} color={Colors.gray500} />
                <Text style={styles.offlineText}>Offline</Text>
              </View>
            )}
          </View>
        </View>
        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
          <Ionicons name="close" size={20} color={Colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Quick stats */}
      <View style={styles.quickStats}>
        <View style={styles.statBox}>
          <Ionicons name="speedometer" size={18} color={Colors.primary} />
          <Text style={styles.statVal}>{animal.speed.toFixed(1)}</Text>
          <Text style={styles.statUnit}>km/h</Text>
        </View>
        <View style={styles.statSep} />
        <View style={styles.statBox}>
          <Ionicons name="footsteps" size={18} color={Colors.secondary} />
          <Text style={styles.statVal}>{animal.distanceTodayKm.toFixed(1)}</Text>
          <Text style={styles.statUnit}>km hoje</Text>
        </View>
        <View style={styles.statSep} />
        <View style={styles.statBox}>
          <Ionicons name="thermometer" size={18} color={animal.bodyTemperature > 39.5 ? Colors.danger : Colors.success} />
          <Text style={styles.statVal}>{animal.bodyTemperature.toFixed(1)}°</Text>
          <Text style={styles.statUnit}>corporal</Text>
        </View>
        <View style={styles.statSep} />
        <View style={styles.statBox}>
          <Ionicons name="scale" size={18} color={Colors.gray500} />
          <Text style={styles.statVal}>{animal.weight}</Text>
          <Text style={styles.statUnit}>kg</Text>
        </View>
      </View>

      {/* Location */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Localização Atual</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="location" size={15} color={Colors.primary} />
            <Text style={styles.infoText}>{animal.pasture}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="navigate" size={15} color={Colors.textTertiary} />
            <Text style={styles.infoText}>
              {animal.location.latitude.toFixed(6)}, {animal.location.longitude.toFixed(6)}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="time" size={15} color={Colors.textTertiary} />
            <Text style={styles.infoText}>
              Última atualização: {format(new Date(animal.lastUpdate), "dd/MM/yyyy 'às' HH:mm:ss", { locale: ptBR })}
            </Text>
          </View>
        </View>
      </View>

      {/* Activity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Nível de Atividade</Text>
        <View style={styles.activityCard}>
          <View style={styles.activityHeader}>
            <Text style={[styles.activityLevel, { color: ACTIVITY_COLORS[animal.activityLevel] }]}>
              {ACTIVITY_LABELS[animal.activityLevel]}
            </Text>
            <Text style={styles.activityPct}>
              {animal.activityLevel === 'high' ? '85%' : animal.activityLevel === 'moderate' ? '55%' : animal.activityLevel === 'low' ? '25%' : '10%'}
            </Text>
          </View>
          <ProgressBar
            value={
              animal.activityLevel === 'high' ? 85 : animal.activityLevel === 'moderate' ? 55 : animal.activityLevel === 'low' ? 25 : 10
            }
            color={ACTIVITY_COLORS[animal.activityLevel]}
            height={10}
          />
        </View>
      </View>

      {/* Device */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Dispositivo IoT</Text>
        <View style={styles.infoCard}>
          <View style={styles.deviceRow}>
            <View style={styles.deviceLeft}>
              <Ionicons name="hardware-chip" size={15} color={Colors.secondary} />
              <Text style={styles.infoText}>{animal.device.serialNumber}</Text>
            </View>
            <View style={[styles.deviceOnline, { backgroundColor: animal.device.isOnline ? Colors.successLight : Colors.dangerLight }]}>
              <Text style={{ fontSize: 11, color: animal.device.isOnline ? Colors.success : Colors.danger, fontWeight: '600' }}>
                {animal.device.isOnline ? 'Online' : 'Offline'}
              </Text>
            </View>
          </View>

          <View style={styles.deviceMetrics}>
            <View style={styles.deviceMetric}>
              <View style={styles.deviceMetricHeader}>
                <Ionicons name="battery-half" size={13} color={batteryColor} />
                <Text style={[styles.deviceMetricVal, { color: batteryColor }]}>{animal.device.batteryLevel}%</Text>
              </View>
              <ProgressBar value={animal.device.batteryLevel} color={batteryColor} height={5} />
              <Text style={styles.deviceMetricLabel}>Bateria</Text>
            </View>
            <View style={styles.deviceMetric}>
              <View style={styles.deviceMetricHeader}>
                <Ionicons name="wifi" size={13} color={Colors.secondary} />
                <Text style={[styles.deviceMetricVal, { color: Colors.secondary }]}>{animal.device.signalStrength}%</Text>
              </View>
              <ProgressBar value={animal.device.signalStrength} color={Colors.secondary} height={5} />
              <Text style={styles.deviceMetricLabel}>Sinal</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="code-slash" size={15} color={Colors.textTertiary} />
            <Text style={styles.infoText}>Firmware v{animal.device.firmwareVersion}</Text>
          </View>
        </View>
      </View>

      {/* Identification */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Identificação</Text>
        <View style={styles.infoCard}>
          <View style={styles.idGrid}>
            <View style={styles.idItem}>
              <Text style={styles.idLabel}>Brinco eletrônico</Text>
              <Text style={styles.idValue}>{animal.earTagId}</Text>
            </View>
            <View style={styles.idItem}>
              <Text style={styles.idLabel}>Lote</Text>
              <Text style={styles.idValue}>{animal.lot}</Text>
            </View>
            <View style={styles.idItem}>
              <Text style={styles.idLabel}>Nascimento</Text>
              <Text style={styles.idValue}>{format(new Date(animal.birthDate), 'dd/MM/yyyy')}</Text>
            </View>
            <View style={styles.idItem}>
              <Text style={styles.idLabel}>ID Dispositivo</Text>
              <Text style={styles.idValue}>{animal.device.id}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* AI Insights */}
      {animal.aiInsights && animal.aiInsights.length > 0 && (
        <View style={styles.section}>
          <View style={styles.aiHeader}>
            <Text style={styles.sectionTitle}>Insights de IA</Text>
            <AIBadge size="sm" />
          </View>
          {animal.aiInsights.map((insight) => (
            <View key={insight.id} style={[styles.insightCard, { borderLeftColor: insight.priority === 'high' ? Colors.danger : insight.priority === 'medium' ? Colors.warning : Colors.primary }]}>
              <View style={styles.insightHeader}>
                <Text style={styles.insightTitle}>{insight.title}</Text>
                <Text style={styles.insightConf}>{Math.round(insight.confidence * 100)}%</Text>
              </View>
              <Text style={styles.insightDesc}>{insight.description}</Text>
            </View>
          ))}
        </View>
      )}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.base,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.base,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.primaryGlass,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  avatarText: {
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
  },
  headerInfo: { flex: 1, gap: 4 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.extrabold,
    color: Colors.textPrimary,
  },
  tag: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textTertiary,
    fontWeight: Typography.fontWeight.medium,
  },
  breed: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
  },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, marginTop: 2 },
  offlinePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.gray100,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  offlineText: { fontSize: 11, color: Colors.gray500, fontWeight: '600' },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
  },

  quickStats: {
    flexDirection: 'row',
    backgroundColor: Colors.gray50,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    gap: Spacing.xs,
    marginBottom: Spacing.base,
  },
  statBox: { flex: 1, alignItems: 'center', gap: 2 },
  statVal: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.extrabold,
    color: Colors.textPrimary,
  },
  statUnit: { fontSize: 10, color: Colors.textTertiary, textAlign: 'center' },
  statSep: { width: 1, backgroundColor: Colors.border, marginVertical: 4 },

  section: { marginBottom: Spacing.base, gap: Spacing.xs },
  sectionTitle: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },
  infoCard: {
    backgroundColor: Colors.gray50,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  infoText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    flex: 1,
  },

  activityCard: {
    backgroundColor: Colors.gray50,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  activityHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  activityLevel: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.bold,
  },
  activityPct: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textTertiary,
    fontWeight: Typography.fontWeight.semibold,
  },

  deviceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  deviceLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  deviceOnline: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  deviceMetrics: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  deviceMetric: { flex: 1, gap: 4 },
  deviceMetricHeader: { flexDirection: 'row', alignItems: 'center', gap: 4, justifyContent: 'space-between' },
  deviceMetricVal: { fontSize: Typography.fontSize.sm, fontWeight: Typography.fontWeight.bold },
  deviceMetricLabel: { fontSize: 10, color: Colors.textTertiary },

  idGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  idItem: { width: '47%' },
  idLabel: { fontSize: 11, color: Colors.textTertiary, fontWeight: '500', marginBottom: 2 },
  idValue: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textPrimary,
  },

  aiHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  insightCard: {
    backgroundColor: Colors.gray50,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    borderLeftWidth: 3,
    gap: 4,
    marginBottom: Spacing.xs,
  },
  insightHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  insightTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
    flex: 1,
  },
  insightConf: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textTertiary,
    fontWeight: Typography.fontWeight.semibold,
  },
  insightDesc: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    lineHeight: 17,
  },
});
