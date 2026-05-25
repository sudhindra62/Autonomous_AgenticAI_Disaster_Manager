import { create } from 'zustand';
import { Incident, Resource } from '../types';

interface AppState {
  incidents: Incident[];
  resources: Resource[];
  activeIncidentId: string | null;
  systemStatus: 'online' | 'degraded' | 'offline';
  aiMode: 'autonomous' | 'manual' | 'advisory';
  
  // Actions
  addIncident: (incident: Incident) => void;
  updateIncident: (id: string, updates: Partial<Incident>) => void;
  setActiveIncident: (id: string | null) => void;
  setSystemStatus: (status: AppState['systemStatus']) => void;
  setAiMode: (mode: AppState['aiMode']) => void;
}

export const useAppStore = create<AppState>((set) => ({
  incidents: [
    {
      id: 'INC-V-001',
      title: 'Seismic Anomaly Detected',
      type: 'Earthquake',
      description: 'Magnitude 6.4 seismic event detected near coast. Potential tsunami risk.',
      severity: 'critical',
      location: { lat: 35.6895, lng: 139.6917 },
      timestamp: Date.now() - 1000 * 60 * 5,
      status: 'active',
      aiConfidence: 0.94,
      affectedPopulation: 1250000,
    },
    {
      id: 'INC-W-042',
      title: 'Wildfire Expansion Strategy',
      type: 'Wildfire',
      description: 'Rapid spread out of control due to high winds. AI predicting structural impact within 2 hours.',
      severity: 'high',
      location: { lat: 34.0522, lng: -118.2437 },
      timestamp: Date.now() - 1000 * 60 * 45,
      status: 'monitoring',
      aiConfidence: 0.88,
      affectedPopulation: 45000,
    },
     {
      id: 'INC-F-103',
      title: 'Structural Integrity Failure',
      type: 'Infrastructure',
      description: 'Dam wall showing micro-fractures. Hydrological models suggest 40% breach probability.',
      severity: 'high',
      location: { lat: 48.8566, lng: 2.3522 },
      timestamp: Date.now() - 1000 * 60 * 120,
      status: 'monitoring',
      aiConfidence: 0.76,
    }
  ],
  resources: [],
  activeIncidentId: null,
  systemStatus: 'online',
  aiMode: 'advisory',

  addIncident: (incident) => set((state) => ({ incidents: [incident, ...state.incidents] })),
  
  updateIncident: (id, updates) => set((state) => ({
    incidents: state.incidents.map((inc) => 
      inc.id === id ? { ...inc, ...updates } : inc
    )
  })),
  
  setActiveIncident: (id) => set({ activeIncidentId: id }),
  setSystemStatus: (status) => set({ systemStatus: status }),
  setAiMode: (mode) => set({ aiMode: mode }),
}));
