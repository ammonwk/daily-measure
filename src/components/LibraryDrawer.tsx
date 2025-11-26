import { useState, useEffect } from 'react';
import { Meal, MealTime, UserSettings, UserRotation, PlanType, DEFAULT_WEIGHTS, BREAKFAST_WEIGHTS } from '../types';
import { MEAL_DATABASE } from '../data/meals';
import { filterMealsByRedList } from '../utils/filters';
import { getUserRotation, addToRotation } from '../utils/storage';
import { CustomMealBuilder } from './CustomMealBuilder';

interface LibraryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  mealTime: MealTime;
  onSelectMeal: (meal: Meal) => void;
  userSettings: UserSettings;
}

type Tab = 'faithfuls' | 'rotation' | 'build';

export function LibraryDrawer({
  isOpen,
  onClose,
  mealTime,
  onSelectMeal,
  userSettings,
}: LibraryDrawerProps) {
  const [activeTab, setActiveTab] = useState<Tab>('faithfuls');
  const [userRotation, setUserRotation] = useState<UserRotation[]>([]);

  useEffect(() => {
    if (isOpen) {
      setUserRotation(getUserRotation());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Filter meals by meal time and red list
  const availableMeals = MEAL_DATABASE.filter(m => m.mealTime === mealTime);
  const filteredMeals = filterMealsByRedList(availableMeals, userSettings.redList);

  // Filter user rotation by meal time
  const rotationMeals = userRotation
    .filter(r => r.meal.mealTime === mealTime)
    .map(r => r.meal);
  const filteredRotation = filterMealsByRedList(rotationMeals, userSettings.redList);

  const handleSelectMeal = (meal: Meal) => {
    onSelectMeal(meal);
    onClose();
  };

  const handleSaveCustomMeal = (meal: Meal, saveToRotation: boolean, customName?: string) => {
    if (saveToRotation) {
      const rotation: UserRotation = {
        id: meal.id,
        name: customName || meal.name,
        meal,
        createdAt: new Date().toISOString(),
      };
      addToRotation(rotation);
      setUserRotation(prev => [...prev, rotation]);
    }
    // Use the meal immediately
    onSelectMeal(meal);
    onClose();
  };

  const handleDeleteFromRotation = (mealId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const { removeFromRotation } = require('../utils/storage');
    removeFromRotation(mealId);
    setUserRotation(prev => prev.filter(r => r.id !== mealId));
  };

  const getWeightDisplay = (meal: Meal, planType: PlanType) => {
    return meal.components.map(c => {
      let quantity = c.quantity;

      // Override with plan-specific defaults for lunch/dinner
      if (mealTime === 'lunch' || mealTime === 'dinner') {
        if (c.type === 'protein' && c.ingredient !== 'Eggs') {
          quantity = DEFAULT_WEIGHTS[planType].protein;
        }
      }

      // Breakfast eggs are always 2
      if (mealTime === 'breakfast' && c.ingredient.includes('Eggs')) {
        quantity = BREAKFAST_WEIGHTS[planType];
      }

      return `${c.ingredient} (${quantity})`;
    }).join(', ');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative bg-cream w-full sm:max-w-2xl sm:rounded-lg max-h-[85vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-slate/20">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-serif text-charcoal">
              Choose {mealTime.charAt(0).toUpperCase() + mealTime.slice(1)}
            </h2>
            <button
              onClick={onClose}
              className="text-slate hover:text-charcoal text-2xl leading-none"
            >
              ×
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('faithfuls')}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                activeTab === 'faithfuls'
                  ? 'bg-sage text-white'
                  : 'bg-white text-charcoal hover:bg-slate/10'
              }`}
            >
              Old Faithfuls
            </button>
            <button
              onClick={() => setActiveTab('rotation')}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                activeTab === 'rotation'
                  ? 'bg-sage text-white'
                  : 'bg-white text-charcoal hover:bg-slate/10'
              }`}
            >
              My Rotation ({filteredRotation.length})
            </button>
            <button
              onClick={() => setActiveTab('build')}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                activeTab === 'build'
                  ? 'bg-sage text-white'
                  : 'bg-white text-charcoal hover:bg-slate/10'
              }`}
            >
              Build New
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'faithfuls' && (
            <div className="space-y-3">
              {filteredMeals.length === 0 ? (
                <p className="text-slate text-center py-8">
                  No meals available with your current restrictions.
                  Try adjusting your Red List settings.
                </p>
              ) : (
                filteredMeals.map(meal => (
                  <button
                    key={meal.id}
                    onClick={() => handleSelectMeal(meal)}
                    className="w-full text-left bg-white rounded-lg p-4 hover:shadow-md transition-shadow border border-transparent hover:border-sage/30"
                  >
                    <h3 className="font-serif text-lg text-charcoal mb-1">
                      {meal.name}
                    </h3>
                    <p className="text-sm text-slate italic mb-2">
                      {meal.description}
                    </p>
                    <p className="text-xs text-charcoal/70">
                      {getWeightDisplay(meal, userSettings.planType)}
                    </p>
                  </button>
                ))
              )}
            </div>
          )}

          {activeTab === 'rotation' && (
            <div className="space-y-3">
              {filteredRotation.length === 0 ? (
                <p className="text-slate text-center py-8">
                  No saved meals yet. Save meals from Old Faithfuls or Build New.
                </p>
              ) : (
                filteredRotation.map(meal => {
                  const rotationEntry = userRotation.find(r => r.meal.id === meal.id);
                  return (
                    <div
                      key={meal.id}
                      className="relative bg-white rounded-lg p-4 hover:shadow-md transition-shadow border border-transparent hover:border-sage/30 group"
                    >
                      <button
                        onClick={() => handleSelectMeal(meal)}
                        className="w-full text-left"
                      >
                        <h3 className="font-serif text-lg text-charcoal mb-1">
                          {meal.name}
                        </h3>
                        <p className="text-sm text-slate italic mb-2">
                          {meal.description}
                        </p>
                        <p className="text-xs text-charcoal/70">
                          {getWeightDisplay(meal, userSettings.planType)}
                        </p>
                      </button>
                      {rotationEntry && meal.id.startsWith('custom_') && (
                        <button
                          onClick={(e) => handleDeleteFromRotation(rotationEntry.id, e)}
                          className="absolute top-2 right-2 p-2 rounded-full bg-terracotta/10 text-terracotta opacity-0 group-hover:opacity-100 transition-opacity hover:bg-terracotta hover:text-white"
                          title="Delete from rotation"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === 'build' && (
            <CustomMealBuilder
              mealTime={mealTime}
              planType={userSettings.planType}
              onSave={handleSaveCustomMeal}
              onCancel={onClose}
            />
          )}
        </div>
      </div>
    </div>
  );
}
