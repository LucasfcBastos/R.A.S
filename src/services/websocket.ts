import { WSMessage, LocationUpdate, AnimalStatus } from '../types';
import { MOCK_ANIMALS } from './mockData';

type MessageHandler = (message: WSMessage) => void;

class WebSocketService {
  private handlers: Set<MessageHandler> = new Set();
  private simulationInterval: ReturnType<typeof setInterval> | null = null;
  private isConnected = false;

  connect(url: string = 'ws://localhost:8080/ws') {
    // In production, create actual WebSocket connection here
    // For now, simulate real-time updates
    this.isConnected = true;
    this._startSimulation();
    console.log(`[WS] Connected to ${url}`);
  }

  disconnect() {
    this.isConnected = false;
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
      this.simulationInterval = null;
    }
  }

  subscribe(handler: MessageHandler) {
    this.handlers.add(handler);
    return () => this.handlers.delete(handler);
  }

  private _emit(message: WSMessage) {
    this.handlers.forEach((h) => h(message));
  }

  private _startSimulation() {
    // Simulate location updates every 3 seconds
    this.simulationInterval = setInterval(() => {
      const animal = MOCK_ANIMALS[Math.floor(Math.random() * MOCK_ANIMALS.length)];
      if (!animal.device.isOnline) return;

      const jitter = 0.0001;
      const update: LocationUpdate = {
        animalId: animal.id,
        location: {
          latitude: animal.location.latitude + (Math.random() - 0.5) * jitter,
          longitude: animal.location.longitude + (Math.random() - 0.5) * jitter,
          timestamp: new Date().toISOString(),
        },
        speed: Math.max(0, animal.speed + (Math.random() - 0.5) * 0.5),
        status: animal.status,
      };

      this._emit({
        type: 'location_update',
        payload: update,
        timestamp: new Date().toISOString(),
      });
    }, 3000);
  }
}

export const wsService = new WebSocketService();
