export type SprinklerStatus = 'Working' | 'Broken' | 'Maintenance';

export interface Sprinkler {
  id: string; // e.g., "S1", "S2"
  lat: number;
  lng: number;
  status: SprinklerStatus;
  flowRate: number; // L/m
  waterUsage: number; // Last 24h
  lastMaintenance?: string;
  zone: string; // "Red Course", "Blue Course", "Green Course"
  hole?: number;
  imageUrl?: string;
}

export interface MaintenanceTask {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Done';
  assignedTo?: string; // User ID or Name
  sprinklerId?: string;
  createdAt: string;
}

export interface Worker {
  id: string;
  name: string;
  phone: string;
  role: 'Green Keeper' | 'Assistant Green Keeper' | 'Fontainier' | 'Jardiner';
  avatar?: string;
}

export interface WeatherData {
  temp: number;
  humidity: number;
  windSpeed: number;
  description: string;
}
