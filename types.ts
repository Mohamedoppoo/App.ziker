
export interface Dhikr {
  arabic: string;
  transliteration: string;
  translation: string;
  benefit?: string;
}

export interface UserStats {
  todayTotal: number;
  hourlyGoalProgress: number; // 0 to 10
  currentHour: number;
  completedHours: number[];
}

export enum AppScreen {
  HOME = 'HOME',
  STATS = 'STATS',
  AI_INSIGHTS = 'AI_INSIGHTS',
  SETTINGS = 'SETTINGS'
}
