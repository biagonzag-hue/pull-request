import type { Settings } from './types';

export const DEFAULT_SETTINGS_ID = 'app' as const;

export function createDefaultSettings(now: Date = new Date()): Settings {
  return {
    id: DEFAULT_SETTINGS_ID,
    barKg: 20,
    incrementKg: 2.5,
    platesInventory: [],
    theme: 'dark',
    createdAt: now.toISOString(),
  };
}
