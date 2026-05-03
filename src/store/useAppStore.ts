import { useState, useCallback, useEffect } from 'react';
import { Sprinkler, MaintenanceTask, Worker, WeatherData } from '../types';

// Initial Mock Data
const initialSprinklers: Sprinkler[] = [
  { id: 'S1', lat: 33.9165, lng: -6.8275, status: 'Working', flowRate: 45, waterUsage: 120, zone: 'Red Course', hole: 1 },
  { id: 'S2', lat: 33.9168, lng: -6.8280, status: 'Broken', flowRate: 0, waterUsage: 0, zone: 'Red Course', hole: 1 },
  { id: 'S14', lat: 33.9175, lng: -6.8290, status: 'Maintenance', flowRate: 15, waterUsage: 40, zone: 'Blue Course', hole: 5 },
  { id: 'S3', lat: 33.9162, lng: -6.8270, status: 'Working', flowRate: 42, waterUsage: 110, zone: 'Red Course', hole: 1 },
];

const initialWorkers: Worker[] = [
  { id: 'w1', name: 'Ahmed Saidi', phone: '+212 600 112233', role: 'Green Keeper' },
  { id: 'w2', name: 'Karim Benani', phone: '+212 600 445566', role: 'Fontainier' },
];

const initialTasks: MaintenanceTask[] = [
  { id: 't1', title: 'Fix S2 Leak', description: 'Main valve seal broken on S2', priority: 'High', status: 'Open', sprinklerId: 'S2', createdAt: new Date().toISOString() },
];

export function useAppStore() {
  const [sprinklers, setSprinklers] = useState<Sprinkler[]>(initialSprinklers);
  const [tasks, setTasks] = useState<MaintenanceTask[]>(initialTasks);
  const [workers] = useState<Worker[]>(initialWorkers);
  const [weather, setWeather] = useState<WeatherData>({ temp: 24, humidity: 45, windSpeed: 12, description: 'Sunny' });

  // Update a sprinkler status
  const updateSprinklerStatus = useCallback((id: string, status: Sprinkler['status']) => {
    setSprinklers(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  }, []);

  // Add a task
  const addTask = useCallback((task: Omit<MaintenanceTask, 'id' | 'createdAt'>) => {
    const newTask: MaintenanceTask = {
      ...task,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
  }, []);

  const updateTaskStatus = useCallback((id: string, status: MaintenanceTask['status']) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  }, []);

  return {
    sprinklers,
    tasks,
    workers,
    weather,
    updateSprinklerStatus,
    addTask,
    updateTaskStatus
  };
}
