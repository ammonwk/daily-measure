import { useState, useMemo } from 'react';
import { DailyPlan, SelectedMeal } from '../types';
import { formatDateDisplay } from '../utils/dates';
import { Button } from './Button';

interface GroceryListProps {
  isOpen: boolean;
  onClose: () => void;
  dailyPlan: DailyPlan;
  dates: string[];
}

interface GroceryItem {
  ingredient: string;
  quantities: { date: string; mealTime: string; quantity: string; multiplier: number }[];
  totalQuantity: string;
}

interface MealMultipliers {
  [dateAndMeal: string]: number; // e.g., "2025-11-23-breakfast": 2
}

export function GroceryList({ isOpen, onClose, dailyPlan, dates }: GroceryListProps) {
  const [multipliers, setMultipliers] = useState<MealMultipliers>({});
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  // Aggregate ingredients
  const groceryItems = useMemo(() => {
    const itemsMap: Record<string, GroceryItem> = {};

    dates.forEach(date => {
      const dayPlan = dailyPlan[date];
      if (!dayPlan) return;

      (['breakfast', 'lunch', 'dinner'] as const).forEach(mealTime => {
        const meal: SelectedMeal | undefined = dayPlan[mealTime];
        if (!meal) return;

        const mealKey = `${date}-${mealTime}`;
        const multiplier = multipliers[mealKey] || 1;

        meal.meal.components.forEach(component => {
          const qty = meal.customWeights?.[component.type] || component.quantity;
          const ingredient = component.ingredient;

          if (!itemsMap[ingredient]) {
            itemsMap[ingredient] = {
              ingredient,
              quantities: [],
              totalQuantity: '',
            };
          }

          itemsMap[ingredient].quantities.push({
            date,
            mealTime,
            quantity: qty,
            multiplier,
          });
        });
      });
    });

    // Calculate totals - aggregate same quantities
    Object.values(itemsMap).forEach(item => {
      const qtyCounts: Record<string, number> = {};
      item.quantities.forEach(q => {
        const baseQty = q.quantity;
        const count = q.multiplier;
        qtyCounts[baseQty] = (qtyCounts[baseQty] || 0) + count;
      });

      const aggregated = Object.entries(qtyCounts)
        .map(([qty, count]) => (count > 1 ? `${qty} x ${count}` : qty))
        .join(', ');

      item.totalQuantity = aggregated;
    });

    return Object.values(itemsMap).sort((a, b) => a.ingredient.localeCompare(b.ingredient));
  }, [dailyPlan, dates, multipliers]);

  const handleMultiplierChange = (date: string, mealTime: string, value: number) => {
    const key = `${date}-${mealTime}`;
    setMultipliers(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleToggleCheck = (ingredient: string) => {
    setCheckedItems(prev => {
      const updated = new Set(prev);
      if (updated.has(ingredient)) {
        updated.delete(ingredient);
      } else {
        updated.add(ingredient);
      }
      return updated;
    });
  };

  const handleClearChecks = () => {
    setCheckedItems(new Set());
  };

  const handleExport = async () => {
    const sections: string[] = [];

    sections.push('GROCERY LIST');
    sections.push('='.repeat(40));
    sections.push('');

    groceryItems.forEach(item => {
      sections.push(`[ ] ${item.ingredient}: ${item.totalQuantity}`);
    });

    const text = sections.join('\n');

    try {
      await navigator.clipboard.writeText(text);
      alert('Grocery list copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  // Get meals with their dates for multiplier controls
  const mealsWithDates = useMemo(() => {
    const meals: { date: string; mealTime: string; meal: SelectedMeal }[] = [];

    dates.forEach(date => {
      const dayPlan = dailyPlan[date];
      if (!dayPlan) return;

      (['breakfast', 'lunch', 'dinner'] as const).forEach(mealTime => {
        const meal = dayPlan[mealTime];
        if (meal) {
          meals.push({ date, mealTime, meal });
        }
      });
    });

    return meals;
  }, [dailyPlan, dates]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-cream w-full sm:max-w-3xl sm:rounded-lg max-h-[85vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-slate/20">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-serif text-charcoal">Grocery List</h2>
              <p className="text-sm text-slate mt-1">
                Aggregated ingredients from {dates.length} day{dates.length > 1 ? 's' : ''}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-slate hover:text-charcoal text-2xl leading-none"
            >
              ×
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {groceryItems.length === 0 ? (
            <p className="text-slate text-center py-12">
              No meals planned for the selected dates.
              <br />
              Plan some meals to generate a grocery list.
            </p>
          ) : (
            <>
              {/* Batch Multipliers */}
              {mealsWithDates.length > 0 && (
                <section>
                  <h3 className="font-serif text-lg mb-3 text-charcoal">Batch Multipliers</h3>
                  <p className="text-sm text-slate mb-3">
                    Multiply quantities for meal prep (e.g., make a meal 4 times)
                  </p>
                  <div className="space-y-2">
                    {mealsWithDates.map(({ date, mealTime, meal }) => {
                      const key = `${date}-${mealTime}`;
                      const currentMultiplier = multipliers[key] || 1;

                      return (
                        <div
                          key={key}
                          className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate/20"
                        >
                          <div className="flex-1">
                            <div className="font-medium text-charcoal text-sm">
                              {meal.meal.name}
                            </div>
                            <div className="text-xs text-slate">
                              {formatDateDisplay(date)} - {mealTime.charAt(0).toUpperCase() + mealTime.slice(1)}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleMultiplierChange(date, mealTime, Math.max(1, currentMultiplier - 1))}
                              className="w-8 h-8 rounded-full bg-slate/10 hover:bg-slate/20 transition-colors flex items-center justify-center"
                            >
                              −
                            </button>
                            <span className="w-12 text-center font-mono text-sm">
                              {currentMultiplier}x
                            </span>
                            <button
                              onClick={() => handleMultiplierChange(date, mealTime, currentMultiplier + 1)}
                              className="w-8 h-8 rounded-full bg-slate/10 hover:bg-slate/20 transition-colors flex items-center justify-center"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Grocery Items */}
              <section>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-serif text-lg text-charcoal">Shopping List</h3>
                  {checkedItems.size > 0 && (
                    <button
                      onClick={handleClearChecks}
                      className="text-xs text-slate hover:text-charcoal"
                    >
                      Clear checks
                    </button>
                  )}
                </div>
                <div className="space-y-1">
                  {groceryItems.map(item => (
                    <label
                      key={item.ingredient}
                      className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                        checkedItems.has(item.ingredient)
                          ? 'bg-sage/10 opacity-60'
                          : 'bg-white hover:bg-slate/5'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checkedItems.has(item.ingredient)}
                        onChange={() => handleToggleCheck(item.ingredient)}
                        className="mt-1 w-4 h-4 rounded accent-sage"
                      />
                      <div className="flex-1">
                        <div className={`text-sm ${checkedItems.has(item.ingredient) ? 'line-through' : ''}`}>
                          {item.ingredient}
                        </div>
                        <div className="text-xs text-slate font-mono mt-1">
                          {item.totalQuantity}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>

        {/* Footer */}
        {groceryItems.length > 0 && (
          <div className="p-6 border-t border-slate/20 flex gap-2">
            <Button variant="tertiary" onClick={onClose} className="flex-1">
              Close
            </Button>
            <Button variant="primary" onClick={handleExport} className="flex-1">
              Copy to Clipboard
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
