import { Meal, RedListCategory } from '../types';

/**
 * Filters meals based on the user's red list restrictions.
 * If any component of a meal has a red list tag that matches the user's restrictions,
 * the entire meal is filtered out.
 */
export function filterMealsByRedList(meals: Meal[], redList: RedListCategory[]): Meal[] {
  return meals.filter(meal => {
    // Check if any component has a restricted ingredient
    const hasRestrictedIngredient = meal.components.some(component =>
      component.redListTags.some(tag => redList.includes(tag))
    );
    return !hasRestrictedIngredient;
  });
}

/**
 * Get human-readable label for red list category
 */
export function getRedListLabel(category: RedListCategory): string {
  const labels: Record<RedListCategory, string> = {
    sugar: 'Sugar (Global Ban)',
    flour: 'Flour (Global Ban)',
    caffeine: 'Caffeine',
    pork: 'Pork',
    shellfish: 'Shellfish',
    nightshades: 'Nightshades (Tomatoes, Peppers, etc.)',
    starchy_veggies: 'Starchy Vegetables (Corn, Peas, Potatoes)',
    nuts: 'Nuts & Nut Butters',
  };
  return labels[category];
}
