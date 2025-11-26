import { useState } from 'react';
import { SelectedMeal, MealTime, ComponentType } from '../types';
import { Button } from './Button';

interface MealCardProps {
  mealTime: MealTime;
  selectedMeal?: SelectedMeal;
  onPlan: () => void;
  onClear?: () => void;
  onUpdate?: (customWeights: Record<ComponentType, string>) => void;
  onReset?: () => void;
}

export function MealCard({ mealTime, selectedMeal, onPlan, onClear, onUpdate, onReset }: MealCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedWeights, setEditedWeights] = useState<Record<string, string>>({});

  const mealTimeLabels: Record<MealTime, string> = {
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    dinner: 'Dinner',
  };

  const handleEditClick = () => {
    if (selectedMeal) {
      // Initialize edited weights with current values
      const currentWeights: Record<string, string> = {};
      selectedMeal.meal.components.forEach(c => {
        currentWeights[c.type] = selectedMeal.customWeights?.[c.type] || c.quantity;
      });
      setEditedWeights(currentWeights);
      setIsEditing(true);
    }
  };

  const handleSaveEdit = () => {
    if (onUpdate && selectedMeal) {
      const weightsToSave: Record<ComponentType, string> = {} as Record<ComponentType, string>;
      selectedMeal.meal.components.forEach(c => {
        weightsToSave[c.type] = editedWeights[c.type] || c.quantity;
      });
      onUpdate(weightsToSave);
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditedWeights({});
  };

  const handleWeightChange = (componentType: string, value: string) => {
    setEditedWeights(prev => ({
      ...prev,
      [componentType]: value,
    }));
  };

  const handleReset = () => {
    if (onReset) {
      onReset();
    }
    setIsEditing(false);
    setEditedWeights({});
  };

  const hasCustomization = selectedMeal && selectedMeal.customWeights &&
    Object.keys(selectedMeal.customWeights).length > 0;

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
      <h2 className="text-xl mb-4 text-charcoal">{mealTimeLabels[mealTime]}</h2>

      {selectedMeal ? (
        <div className="space-y-3">
          <div>
            <h3 className="font-serif text-lg text-charcoal mb-1">
              {selectedMeal.meal.name}
            </h3>
            <p className="text-sm text-slate italic mb-3">
              {selectedMeal.meal.description}
            </p>
          </div>

          <div className="space-y-2">
            {selectedMeal.meal.components.map((component, idx) => {
              const currentQty = selectedMeal.customWeights?.[component.type] || component.quantity;
              const isCustomized = selectedMeal.customWeights?.[component.type] &&
                selectedMeal.customWeights[component.type] !== component.quantity;

              return (
                <div key={idx} className="text-sm text-charcoal">
                  {isEditing ? (
                    <div className="flex gap-2 items-center">
                      <span className="flex-1">{component.ingredient}</span>
                      <input
                        type="text"
                        value={editedWeights[component.type] || currentQty}
                        onChange={(e) => handleWeightChange(component.type, e.target.value)}
                        className="w-24 px-2 py-1 border border-slate/30 rounded text-xs font-mono focus:border-sage focus:outline-none"
                      />
                    </div>
                  ) : (
                    <div className="flex justify-between items-center">
                      <span>{component.ingredient}</span>
                      <span className={`font-mono ${isCustomized ? 'text-sage font-medium' : 'text-slate'}`}>
                        {currentQty}
                        {isCustomized && ' *'}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {hasCustomization && !isEditing && (
            <p className="text-xs text-sage italic">
              * Customized from default
            </p>
          )}

          {selectedMeal.meal.flavorNote && (
            <p className="text-xs text-slate italic mt-2 pt-2 border-t border-slate/20">
              {selectedMeal.meal.flavorNote}
            </p>
          )}

          <div className="space-y-2 mt-4">
            {isEditing ? (
              <div className="flex gap-2">
                <Button variant="primary" size="sm" onClick={handleSaveEdit} className="flex-1">
                  Save
                </Button>
                <Button variant="tertiary" size="sm" onClick={handleCancelEdit}>
                  Cancel
                </Button>
              </div>
            ) : (
              <>
                <div className="flex gap-2">
                  <Button variant="tertiary" size="sm" onClick={handleEditClick} className="flex-1">
                    Edit Portions
                  </Button>
                  <Button variant="tertiary" size="sm" onClick={onPlan}>
                    Change Meal
                  </Button>
                </div>
                <div className="flex gap-2">
                  {hasCustomization && onReset && (
                    <Button variant="tertiary" size="sm" onClick={handleReset} className="flex-1">
                      Reset to Default
                    </Button>
                  )}
                  {onClear && (
                    <Button variant="tertiary" size="sm" onClick={onClear} className={hasCustomization ? '' : 'flex-1'}>
                      Clear
                    </Button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-slate mb-4">Plan your {mealTime}</p>
          <Button onClick={onPlan}>Plan {mealTimeLabels[mealTime]}</Button>
        </div>
      )}
    </div>
  );
}
