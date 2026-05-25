export type IncidentSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface LocationCoordinates {
  lat: number;
  lng: number;
}

export interface Incident {
  id: string;
  type: string;
  title: string;
  description: string;
  severity: IncidentSeverity;
  location: LocationCoordinates;
  timestamp: number;
  status: 'active' | 'resolved' | 'monitoring';
  aiConfidence?: number;
  affectedPopulation?: number;
}

export interface Resource {
  id: string;
  type: 'drone' | 'medical' | 'fire' | 'police' | 'supplies';
  status: 'available' | 'deployed' | 'maintenance';
  location: LocationCoordinates;
  destination?: LocationCoordinates;
}
