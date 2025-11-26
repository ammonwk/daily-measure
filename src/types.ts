// Core types for The Daily Measure

export type MealTime = 'breakfast' | 'lunch' | 'dinner';

export type PlanType = 'woman' | 'man';

export type RedListCategory =
  | 'sugar'
  | 'flour'
  | 'caffeine'
  | 'pork'
  | 'shellfish'
  | 'nightshades'
  | 'starchy_veggies'
  | 'nuts';

export type ComponentType = 'protein' | 'starch' | 'veg' | 'fat' | 'fruit' | 'salad';

export interface MealComponent {
  type: ComponentType;
  ingredient: string;
  quantity: string;
  redListTags: RedListCategory[];
}

export interface Meal {
  id: string;
  name: string;
  mealTime: MealTime;
  description: string;
  components: MealComponent[];
  flavorNote?: string;
}

export interface SelectedMeal {
  mealTime: MealTime;
  meal: Meal;
  customWeights?: Record<ComponentType, string>;
}

export interface UserSettings {
  planType: PlanType;
  redList: RedListCategory[];
  exportFormat: 'standard' | 'shorthand';
}

export interface UserRotation {
  id: string;
  name: string;
  meal: Meal;
  createdAt: string;
}

export interface SingleDayPlan {
  breakfast?: SelectedMeal;
  lunch?: SelectedMeal;
  dinner?: SelectedMeal;
}

export interface DailyPlan {
  [date: string]: SingleDayPlan;
}

export type DateView = 'today' | 'three-day' | 'week';

// Default weights based on plan type
export const DEFAULT_WEIGHTS: Record<PlanType, Record<ComponentType, string>> = {
  woman: {
    protein: '4oz',
    starch: '1oz',
    veg: '6oz',
    salad: '8oz',
    fat: '1 tbsp',
    fruit: '6oz',
  },
  man: {
    protein: '6oz',
    starch: '1oz',
    veg: '6oz',
    salad: '8oz',
    fat: '1 tbsp',
    fruit: '6oz',
  },
};

// Breakfast has different protein weights
export const BREAKFAST_WEIGHTS: Record<PlanType, string> = {
  woman: '2 eggs',
  man: '2 eggs',
};
