// ─── Animal / Bovine ───────────────────────────────────────────────────────

export type AnimalStatus = 'normal' | 'attention' | 'alert' | 'offline';
export type ActivityLevel = 'low' | 'moderate' | 'high' | 'resting';
export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';
export type AlertType =
  | 'geofence_exit'
  | 'device_offline'
  | 'suspicious_movement'
  | 'abnormal_behavior'
  | 'excessive_stay'
  | 'possible_theft'
  | 'low_battery'
  | 'sensor_failure'
  | 'health_anomaly';

export interface GeoLocation {
  latitude: number;
  longitude: number;
  altitude?: number;
  accuracy?: number;
  timestamp: string;
}

export interface IoTDevice {
  id: string;
  serialNumber: string;
  firmwareVersion: string;
  batteryLevel: number;
  signalStrength: number;
  lastSync: string;
  isOnline: boolean;
}

export interface MovementPoint {
  location: GeoLocation;
  speed: number;
  timestamp: string;
}

export interface Animal {
  id: string;
  name: string;
  tagNumber: string;
  earTagId: string;
  breed: string;
  weight: number;
  birthDate: string;
  gender: 'male' | 'female';
  lot: string;
  pasture: string;
  status: AnimalStatus;
  location: GeoLocation;
  lastUpdate: string;
  speed: number;
  distanceTodayKm: number;
  activityLevel: ActivityLevel;
  bodyTemperature: number;
  device: IoTDevice;
  movementHistory: MovementPoint[];
  alertCount: number;
  imageUrl?: string;
  aiInsights?: AIInsight[];
}

// ─── Alerts ────────────────────────────────────────────────────────────────

export interface Alert {
  id: string;
  animalId: string;
  animalName: string;
  animalTag: string;
  type: AlertType;
  severity: AlertSeverity;
  message: string;
  description: string;
  location?: GeoLocation;
  timestamp: string;
  isRead: boolean;
  isResolved: boolean;
  resolvedAt?: string;
  resolvedBy?: string;
}

// ─── Farm / Geofence ───────────────────────────────────────────────────────

export interface FarmZone {
  id: string;
  name: string;
  type: 'farm_boundary' | 'pasture' | 'corral' | 'water_source' | 'restricted' | 'geofence';
  coordinates: GeoLocation[];
  color?: string;
  description?: string;
}

export interface Farm {
  id: string;
  name: string;
  ownerName: string;
  totalAreaHa: number;
  location: GeoLocation;
  zones: FarmZone[];
}

// ─── Dashboard Stats ───────────────────────────────────────────────────────

export interface HerdStats {
  totalAnimals: number;
  activeAnimals: number;
  alertAnimals: number;
  attentionAnimals: number;
  offlineAnimals: number;
  monitoredAreaKm2: number;
  activeDevices: number;
  totalDevices: number;
  activityRate: number;
  monitoringEfficiency: number;
}

export interface DailyActivity {
  hour: number;
  avgSpeed: number;
  activeCount: number;
}

export interface WeeklyAlerts {
  day: string;
  count: number;
  critical: number;
}

// ─── Reports ───────────────────────────────────────────────────────────────

export interface Report {
  id: string;
  title: string;
  type: 'movement' | 'alerts' | 'coverage' | 'performance' | 'health';
  period: 'daily' | 'weekly' | 'monthly' | 'custom';
  generatedAt: string;
  summary: string;
  data: Record<string, unknown>;
}

// ─── AI ────────────────────────────────────────────────────────────────────

export interface AIInsight {
  id: string;
  type: 'behavior_anomaly' | 'escape_prediction' | 'sensor_failure' | 'pattern_analysis' | 'recommendation';
  title: string;
  description: string;
  confidence: number;
  timestamp: string;
  priority: 'low' | 'medium' | 'high';
}

// ─── WebSocket ─────────────────────────────────────────────────────────────

export interface WSMessage<T = unknown> {
  type: 'location_update' | 'status_change' | 'alert' | 'device_update' | 'ping';
  payload: T;
  timestamp: string;
}

export interface LocationUpdate {
  animalId: string;
  location: GeoLocation;
  speed: number;
  status: AnimalStatus;
}

// ─── Navigation ────────────────────────────────────────────────────────────

export type RootTabParamList = {
  Dashboard: undefined;
  Map: { focusAnimalId?: string };
  Herd: undefined;
  Alerts: undefined;
  Reports: undefined;
};

export type RootStackParamList = {
  Main: undefined;
  AnimalDetail: { animalId: string };
  AlertDetail: { alertId: string };
  ReportDetail: { reportId: string };
  Settings: undefined;
};
