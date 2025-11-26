import { useState, useEffect, useMemo } from 'react';
import { MealTime, Meal, DailyPlan, SingleDayPlan, SelectedMeal, UserSettings, DEFAULT_WEIGHTS, BREAKFAST_WEIGHTS, DateView } from './types';
import { getUserSettings, saveUserSettings, getDailyPlan, saveDailyPlan } from './utils/storage';
import { exportDailyPlan, exportMultiDay } from './utils/textExport';
import { getToday, getThreeDayDates, getWeekDates } from './utils/dates';
import { MealCard } from './components/MealCard';
import { LibraryDrawer } from './components/LibraryDrawer';
import { Settings } from './components/Settings';
import { DateSelector } from './components/DateSelector';
import { GroceryList } from './components/GroceryList';
import { Button } from './components/Button';

function App() {
  const [dailyPlan, setDailyPlan] = useState<DailyPlan>({});
  const [userSettings, setUserSettings] = useState<UserSettings>(getUserSettings());
  const [dateView, setDateView] = useState<DateView>('today');
  const [selectedDate, setSelectedDate] = useState<string>(getToday());
  const [libraryOpen, setLibraryOpen] = useState<MealTime | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [groceryListOpen, setGroceryListOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  // Load daily plan on mount
  useEffect(() => {
    setDailyPlan(getDailyPlan());
  }, []);

  // Save daily plan whenever it changes
  useEffect(() => {
    saveDailyPlan(dailyPlan);
  }, [dailyPlan]);

  // Get available dates based on current view
  const availableDates = useMemo(() => {
    if (dateView === 'today') return [selectedDate];
    if (dateView === 'three-day') return getThreeDayDates();
    if (dateView === 'week') return getWeekDates(selectedDate);
    return [selectedDate];
  }, [dateView, selectedDate]);

  // Update selected date when view changes
  useEffect(() => {
    if (dateView === 'today') {
      setSelectedDate(getToday());
    } else if (dateView === 'three-day') {
      const threeDayDates = getThreeDayDates();
      if (!threeDayDates.includes(selectedDate)) {
        setSelectedDate(getToday());
      }
    }
  }, [dateView]);

  // Get current day's plan
  const currentDayPlan: SingleDayPlan = dailyPlan[selectedDate] || {};

  const handleSelectMeal = (mealTime: MealTime, meal: Meal) => {
    // Create weights with plan-specific defaults
    const customWeights: Record<string, string> = {};

    meal.components.forEach(component => {
      let quantity = component.quantity;

      // Apply plan-specific weights
      if (mealTime === 'lunch' || mealTime === 'dinner') {
        if (component.type === 'protein' && !component.ingredient.includes('Eggs')) {
          quantity = DEFAULT_WEIGHTS[userSettings.planType].protein;
        } else if (component.type in DEFAULT_WEIGHTS[userSettings.planType]) {
          quantity = DEFAULT_WEIGHTS[userSettings.planType][component.type];
        }
      }

      // Breakfast eggs
      if (mealTime === 'breakfast' && component.ingredient.includes('Eggs')) {
        quantity = BREAKFAST_WEIGHTS[userSettings.planType];
      }

      customWeights[component.type] = quantity;
    });

    const selectedMeal: SelectedMeal = {
      mealTime,
      meal,
      customWeights,
    };

    setDailyPlan(prev => ({
      ...prev,
      [selectedDate]: {
        ...prev[selectedDate],
        [mealTime]: selectedMeal,
      },
    }));
  };

  const handleClearMeal = (mealTime: MealTime) => {
    setDailyPlan(prev => {
      const updated = { ...prev };
      if (updated[selectedDate]) {
        const dayPlan = { ...updated[selectedDate] };
        delete dayPlan[mealTime];

        // Remove day entirely if no meals left
        if (!dayPlan.breakfast && !dayPlan.lunch && !dayPlan.dinner) {
          delete updated[selectedDate];
        } else {
          updated[selectedDate] = dayPlan;
        }
      }
      return updated;
    });
  };

  const handleUpdateMeal = (mealTime: MealTime, customWeights: Record<string, string>) => {
    setDailyPlan(prev => {
      if (!prev[selectedDate] || !prev[selectedDate][mealTime]) return prev;

      return {
        ...prev,
        [selectedDate]: {
          ...prev[selectedDate],
          [mealTime]: {
            ...prev[selectedDate][mealTime]!,
            customWeights,
          },
        },
      };
    });
  };

  const handleResetMeal = (mealTime: MealTime) => {
    setDailyPlan(prev => {
      if (!prev[selectedDate] || !prev[selectedDate][mealTime]) return prev;

      const selectedMeal = prev[selectedDate][mealTime]!;
      const defaultWeights: Record<string, string> = {};

      selectedMeal.meal.components.forEach(component => {
        let quantity = component.quantity;

        // Apply plan-specific defaults (same logic as handleSelectMeal)
        if (mealTime === 'lunch' || mealTime === 'dinner') {
          if (component.type === 'protein' && !component.ingredient.includes('Eggs')) {
            quantity = DEFAULT_WEIGHTS[userSettings.planType].protein;
          } else if (component.type in DEFAULT_WEIGHTS[userSettings.planType]) {
            quantity = DEFAULT_WEIGHTS[userSettings.planType][component.type];
          }
        }

        if (mealTime === 'breakfast' && component.ingredient.includes('Eggs')) {
          quantity = BREAKFAST_WEIGHTS[userSettings.planType];
        }

        defaultWeights[component.type] = quantity;
      });

      return {
        ...prev,
        [selectedDate]: {
          ...prev[selectedDate],
          [mealTime]: {
            ...selectedMeal,
            customWeights: defaultWeights,
          },
        },
      };
    });
  };

  // Copy meal functionality - to be implemented in UI
  // const handleCopyMeal = (mealTime: MealTime, fromDate: string, toDate: string) => {
  //   const sourceMeal = dailyPlan[fromDate]?.[mealTime];
  //   if (!sourceMeal) return;

  //   setDailyPlan(prev => ({
  //     ...prev,
  //     [toDate]: {
  //       ...prev[toDate],
  //       [mealTime]: { ...sourceMeal },
  //     },
  //   }));
  // };

  // const handleCopyDay = (fromDate: string, toDate: string) => {
  //   const sourceDayPlan = dailyPlan[fromDate];
  //   if (!sourceDayPlan) return;

  //   setDailyPlan(prev => ({
  //     ...prev,
  //     [toDate]: { ...sourceDayPlan },
  //   }));
  // };

  const handleUpdateSettings = (settings: UserSettings) => {
    setUserSettings(settings);
    saveUserSettings(settings);
  };

  const handleCopyCommitment = async () => {
    let text: string;

    if (dateView === 'today') {
      text = exportDailyPlan(dailyPlan, userSettings.exportFormat, selectedDate);
    } else {
      text = exportMultiDay(dailyPlan, availableDates, userSettings.exportFormat);
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const hasMeals = currentDayPlan.breakfast || currentDayPlan.lunch || currentDayPlan.dinner;

  return (
    <div className="min-h-screen bg-cream pb-24">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-serif text-charcoal">The Daily Measure</h1>
          <div className="flex gap-3">
            <button
              onClick={() => setGroceryListOpen(true)}
              className="text-slate hover:text-charcoal transition-colors"
              title="Grocery List"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                />
              </svg>
            </button>
            <button
              onClick={() => setSettingsOpen(true)}
              className="text-slate hover:text-charcoal transition-colors"
              title="Settings"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* The Sanctuary - Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <p className="text-slate">
            Plan your day with structure and serenity.
          </p>
        </div>

        {/* Date Selector */}
        <DateSelector
          currentView={dateView}
          onViewChange={setDateView}
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
          availableDates={availableDates}
        />

        {/* Meal Cards */}
        <div className="space-y-4 mb-6">
          <MealCard
            mealTime="breakfast"
            selectedMeal={currentDayPlan.breakfast}
            onPlan={() => setLibraryOpen('breakfast')}
            onClear={() => handleClearMeal('breakfast')}
            onUpdate={(weights) => handleUpdateMeal('breakfast', weights)}
            onReset={() => handleResetMeal('breakfast')}
          />
          <MealCard
            mealTime="lunch"
            selectedMeal={currentDayPlan.lunch}
            onPlan={() => setLibraryOpen('lunch')}
            onClear={() => handleClearMeal('lunch')}
            onUpdate={(weights) => handleUpdateMeal('lunch', weights)}
            onReset={() => handleResetMeal('lunch')}
          />
          <MealCard
            mealTime="dinner"
            selectedMeal={currentDayPlan.dinner}
            onPlan={() => setLibraryOpen('dinner')}
            onClear={() => handleClearMeal('dinner')}
            onUpdate={(weights) => handleUpdateMeal('dinner', weights)}
            onReset={() => handleResetMeal('dinner')}
          />
        </div>
      </main>

      {/* Footer with Copy Button */}
      {hasMeals && (
        <footer className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-slate/20">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <Button
              onClick={handleCopyCommitment}
              className="w-full"
              variant={copySuccess ? 'secondary' : 'primary'}
            >
              {copySuccess ? '✓ Copied to Clipboard' : 'Copy Commitment'}
            </Button>
          </div>
        </footer>
      )}

      {/* Library Drawer */}
      {libraryOpen && (
        <LibraryDrawer
          isOpen={true}
          onClose={() => setLibraryOpen(null)}
          mealTime={libraryOpen}
          onSelectMeal={(meal) => handleSelectMeal(libraryOpen, meal)}
          userSettings={userSettings}
        />
      )}

      {/* Settings Modal */}
      <Settings
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={userSettings}
        onUpdateSettings={handleUpdateSettings}
      />

      {/* Grocery List Modal */}
      <GroceryList
        isOpen={groceryListOpen}
        onClose={() => setGroceryListOpen(false)}
        dailyPlan={dailyPlan}
        dates={availableDates}
      />
    </div>
  );
}

export default App;
