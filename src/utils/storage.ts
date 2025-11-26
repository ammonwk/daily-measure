import { UserSettings, UserRotation, DailyPlan } from '../types';

const STORAGE_KEYS = {
  SETTINGS: 'dailyMeasure_settings',
  ROTATION: 'dailyMeasure_rotation',
  DAILY_PLAN: 'dailyMeasure_dailyPlan',
};

export const DEFAULT_SETTINGS: UserSettings = {
  planType: 'woman',
  redList: ['sugar', 'flour'], // Global bans
  exportFormat: 'standard',
};

export function getUserSettings(): UserSettings {
  const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
  if (!stored) return DEFAULT_SETTINGS;
  try {
    return JSON.parse(stored);
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveUserSettings(settings: UserSettings): void {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}

export function getUserRotation(): UserRotation[] {
  const stored = localStorage.getItem(STORAGE_KEYS.ROTATION);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function saveUserRotation(rotation: UserRotation[]): void {
  localStorage.setItem(STORAGE_KEYS.ROTATION, JSON.stringify(rotation));
}

export function addToRotation(rotation: UserRotation): void {
  const current = getUserRotation();
  saveUserRotation([...current, rotation]);
}

export function removeFromRotation(id: string): void {
  const current = getUserRotation();
  saveUserRotation(current.filter(r => r.id !== id));
}

export function getDailyPlan(): DailyPlan {
  const stored = localStorage.getItem(STORAGE_KEYS.DAILY_PLAN);
  if (!stored) return {};
  try {
    const parsed = JSON.parse(stored);
    // Handle legacy single-day format migration
    if (parsed.breakfast || parsed.lunch || parsed.dinner) {
      const { getToday } = require('./dates');
      const today = getToday();
      return {
        [today]: parsed,
      };
    }
    return parsed;
  } catch {
    return {};
  }
}

export function saveDailyPlan(plan: DailyPlan): void {
  localStorage.setItem(STORAGE_KEYS.DAILY_PLAN, JSON.stringify(plan));
}
