import { DailyPlan, SingleDayPlan, SelectedMeal } from '../types';
import { formatDateDisplay } from './dates';

function formatMealComponents(meal: SelectedMeal, format: 'standard' | 'shorthand'): string {
  const components = meal.meal.components
    .map(c => {
      const qty = meal.customWeights?.[c.type] || c.quantity;
      return format === 'standard'
        ? `${c.ingredient} (${qty})`
        : `${c.ingredient}`;
    })
    .join(', ');

  return components;
}

function formatSingleDayPlan(dayPlan: SingleDayPlan, format: 'standard' | 'shorthand'): string {
  const sections: string[] = [];

  if (dayPlan.breakfast) {
    const prefix = format === 'standard' ? 'Breakfast: ' : 'B: ';
    sections.push(prefix + formatMealComponents(dayPlan.breakfast, format));
  }

  if (dayPlan.lunch) {
    const prefix = format === 'standard' ? 'Lunch: ' : 'L: ';
    sections.push(prefix + formatMealComponents(dayPlan.lunch, format));
  }

  if (dayPlan.dinner) {
    const prefix = format === 'standard' ? 'Dinner: ' : 'D: ';
    sections.push(prefix + formatMealComponents(dayPlan.dinner, format));
  }

  return sections.join('\n\n');
}

/**
 * Export a single day's plan
 */
export function exportSingleDay(dayPlan: SingleDayPlan, format: 'standard' | 'shorthand'): string {
  return formatSingleDayPlan(dayPlan, format);
}

/**
 * Export multiple days' plans
 */
export function exportMultiDay(plan: DailyPlan, dates: string[], format: 'standard' | 'shorthand'): string {
  const sections: string[] = [];

  dates.forEach(date => {
    const dayPlan = plan[date];
    if (dayPlan && (dayPlan.breakfast || dayPlan.lunch || dayPlan.dinner)) {
      sections.push(`=== ${formatDateDisplay(date)} ===`);
      sections.push(formatSingleDayPlan(dayPlan, format));
      sections.push(''); // Empty line between days
    }
  });

  return sections.join('\n');
}

/**
 * Legacy export for backward compatibility - exports today's plan
 */
export function exportDailyPlan(plan: DailyPlan, format: 'standard' | 'shorthand', date?: string): string {
  // If date is provided, export that specific date
  if (date && plan[date]) {
    return formatSingleDayPlan(plan[date], format);
  }

  // Otherwise, try to find today's plan
  const { getToday } = require('./dates');
  const today = getToday();

  if (plan[today]) {
    return formatSingleDayPlan(plan[today], format);
  }

  // Fallback: export first available day
  const dates = Object.keys(plan);
  if (dates.length > 0 && plan[dates[0]]) {
    return formatSingleDayPlan(plan[dates[0]], format);
  }

  return '';
}
