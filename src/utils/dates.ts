/**
 * Date utilities for multi-day planning
 */

/**
 * Format a Date object to YYYY-MM-DD string
 */
export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Parse YYYY-MM-DD string to Date object
 */
export function parseDate(dateString: string): Date {
  return new Date(dateString + 'T00:00:00');
}

/**
 * Get today's date as YYYY-MM-DD
 */
export function getToday(): string {
  return formatDate(new Date());
}

/**
 * Get yesterday's date
 */
export function getYesterday(): string {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return formatDate(date);
}

/**
 * Get tomorrow's date
 */
export function getTomorrow(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return formatDate(date);
}

/**
 * Add days to a date
 */
export function addDays(dateString: string, days: number): string {
  const date = parseDate(dateString);
  date.setDate(date.getDate() + days);
  return formatDate(date);
}

/**
 * Get dates for 3-day view (yesterday, today, tomorrow)
 */
export function getThreeDayDates(): string[] {
  return [getYesterday(), getToday(), getTomorrow()];
}

/**
 * Get dates for week view (7 days starting from a date)
 */
export function getWeekDates(startDate: string = getToday()): string[] {
  const dates: string[] = [];
  for (let i = 0; i < 7; i++) {
    dates.push(addDays(startDate, i));
  }
  return dates;
}

/**
 * Format date for display (e.g., "Today", "Tomorrow", "Mon, Nov 23")
 */
export function formatDateDisplay(dateString: string): string {
  const today = getToday();
  const tomorrow = getTomorrow();
  const yesterday = getYesterday();

  if (dateString === today) return 'Today';
  if (dateString === tomorrow) return 'Tomorrow';
  if (dateString === yesterday) return 'Yesterday';

  const date = parseDate(dateString);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const dayName = days[date.getDay()];
  const month = months[date.getMonth()];
  const day = date.getDate();

  return `${dayName}, ${month} ${day}`;
}

/**
 * Get short day name (e.g., "Mon", "Tue")
 */
export function getShortDayName(dateString: string): string {
  const date = parseDate(dateString);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[date.getDay()];
}

/**
 * Check if a date is today
 */
export function isToday(dateString: string): boolean {
  return dateString === getToday();
}

/**
 * Check if a date is in the past
 */
export function isPast(dateString: string): boolean {
  const date = parseDate(dateString);
  const today = parseDate(getToday());
  return date < today;
}

/**
 * Check if a date is in the future
 */
export function isFuture(dateString: string): boolean {
  const date = parseDate(dateString);
  const today = parseDate(getToday());
  return date > today;
}
