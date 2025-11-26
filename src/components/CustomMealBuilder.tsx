import { useState } from 'react';
import { Meal, MealTime, ComponentType, MealComponent, DEFAULT_WEIGHTS } from '../types';
import { Button } from './Button';

interface CustomMealBuilderProps {
  mealTime: MealTime;
  planType: 'woman' | 'man';
  onSave: (meal: Meal, saveToRotation: boolean, customName?: string) => void;
  onCancel: () => void;
}

// Available ingredients for each component type
const INGREDIENT_OPTIONS: Record<ComponentType, string[]> = {
  protein: [
    'Chicken Breast',
    'Ground Turkey',
    'Ground Beef',
    'Eggs',
    'Tuna',
    'Salmon',
    'Cod',
    'Tilapia',
    'Shrimp',
    'Greek Yogurt',
    'Cottage Cheese',
    'Cheddar Cheese',
  ],
  starch: [
    'Oatmeal',
    'Brown Rice',
    'Quinoa',
    'Sweet Potato',
    'Potato',
    'Whole Wheat Bread',
  ],
  veg: [
    'Broccoli',
    'Green Beans',
    'Asparagus',
    'Zucchini',
    'Carrots',
    'Spinach',
    'Kale',
    'Cauliflower',
    'Brussels Sprouts',
    'Beets',
  ],
  fat: [
    'Olive Oil',
    'Butter',
    'Avocado',
    'Mayonnaise',
    'Sour Cream',
    'Cream Cheese',
    'Nuts (specify)',
  ],
  fruit: [
    'Apple',
    'Banana',
    'Berries',
    'Orange',
    'Grapefruit',
    'Melon',
    'Pear',
    'Grapes',
  ],
  salad: [
    'Mixed Greens',
    'Romaine Lettuce',
    'Spinach',
    'Arugula',
    'Iceberg Lettuce',
    'Cucumber',
  ],
};

export function CustomMealBuilder({ mealTime, planType, onSave, onCancel }: CustomMealBuilderProps) {
  const [selectedComponents, setSelectedComponents] = useState<ComponentType[]>([]);
  const [components, setComponents] = useState<Record<ComponentType, { ingredient: string; quantity: string }>>({} as Record<ComponentType, { ingredient: string; quantity: string }>);
  const [flavorNote, setFlavorNote] = useState('');
  const [mealName, setMealName] = useState('');
  const [saveToRotation, setSaveToRotation] = useState(true);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const handleToggleComponent = (component: ComponentType) => {
    if (selectedComponents.includes(component)) {
      setSelectedComponents(prev => prev.filter(c => c !== component));
      setComponents(prev => {
        const updated = { ...prev };
        delete updated[component];
        return updated;
      });
    } else {
      setSelectedComponents(prev => [...prev, component]);
      // Set default values
      const defaultQuantity = mealTime === 'breakfast' && component === 'protein'
        ? '2 eggs'
        : DEFAULT_WEIGHTS[planType][component] || '1 serving';
      setComponents(prev => ({
        ...prev,
        [component]: {
          ingredient: INGREDIENT_OPTIONS[component][0],
          quantity: defaultQuantity,
        },
      }));
    }
  };

  const handleIngredientChange = (component: ComponentType, ingredient: string) => {
    setComponents(prev => ({
      ...prev,
      [component]: {
        ...prev[component],
        ingredient,
      },
    }));
  };

  const handleQuantityChange = (component: ComponentType, quantity: string) => {
    setComponents(prev => ({
      ...prev,
      [component]: {
        ...prev[component],
        quantity,
      },
    }));
  };

  const handleSaveMeal = () => {
    // Create meal components array
    const mealComponents: MealComponent[] = selectedComponents.map(type => ({
      type,
      ingredient: components[type].ingredient,
      quantity: components[type].quantity,
      redListTags: [], // User can manually tag if needed
    }));

    const meal: Meal = {
      id: `custom_${Date.now()}`,
      name: mealName || 'Custom Meal',
      mealTime,
      description: 'Custom created meal',
      components: mealComponents,
      flavorNote: flavorNote || undefined,
    };

    onSave(meal, saveToRotation, mealName || undefined);
  };

  const canProceedToStep2 = selectedComponents.length > 0;
  const canProceedToStep3 = selectedComponents.every(c => components[c]?.ingredient);
  const canSave = mealName.trim().length > 0;

  return (
    <div className="space-y-6">
      {/* Progress indicator */}
      <div className="flex items-center justify-center gap-2">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${step >= 1 ? 'bg-sage text-white' : 'bg-slate/20 text-slate'}`}>
          1
        </div>
        <div className="w-12 h-0.5 bg-slate/20" />
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${step >= 2 ? 'bg-sage text-white' : 'bg-slate/20 text-slate'}`}>
          2
        </div>
        <div className="w-12 h-0.5 bg-slate/20" />
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${step >= 3 ? 'bg-sage text-white' : 'bg-slate/20 text-slate'}`}>
          3
        </div>
      </div>

      {/* Step 1: Select Components */}
      {step === 1 && (
        <div className="space-y-4">
          <div>
            <h3 className="font-serif text-lg mb-2 text-charcoal">Step 1: Choose Components</h3>
            <p className="text-sm text-slate">Select which parts your meal will have</p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {(['protein', 'starch', 'veg', 'fat', 'fruit', 'salad'] as ComponentType[]).map(component => (
              <button
                key={component}
                onClick={() => handleToggleComponent(component)}
                className={`p-3 rounded-lg border-2 transition-all text-left ${
                  selectedComponents.includes(component)
                    ? 'border-sage bg-sage/10 text-charcoal'
                    : 'border-slate/30 text-slate hover:border-slate/50'
                }`}
              >
                <div className="font-medium capitalize">{component}</div>
                {selectedComponents.includes(component) && (
                  <div className="text-xs mt-1 text-sage">✓ Selected</div>
                )}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <Button variant="tertiary" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => setStep(2)}
              disabled={!canProceedToStep2}
              className="flex-1"
            >
              Next: Choose Ingredients
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Choose Ingredients & Quantities */}
      {step === 2 && (
        <div className="space-y-4">
          <div>
            <h3 className="font-serif text-lg mb-2 text-charcoal">Step 2: Specify Ingredients</h3>
            <p className="text-sm text-slate">Choose what and how much</p>
          </div>

          <div className="space-y-4">
            {selectedComponents.map(component => (
              <div key={component} className="bg-white rounded-lg p-4 border border-slate/20">
                <div className="font-medium capitalize text-charcoal mb-2">{component}</div>
                <div className="space-y-2">
                  <select
                    value={components[component]?.ingredient || ''}
                    onChange={(e) => handleIngredientChange(component, e.target.value)}
                    className="w-full px-3 py-2 border border-slate/30 rounded text-sm focus:border-sage focus:outline-none"
                  >
                    {INGREDIENT_OPTIONS[component].map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={components[component]?.quantity || ''}
                    onChange={(e) => handleQuantityChange(component, e.target.value)}
                    placeholder="e.g., 4oz, 1 cup"
                    className="w-full px-3 py-2 border border-slate/30 rounded text-sm font-mono focus:border-sage focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <Button variant="tertiary" onClick={() => setStep(1)} className="flex-1">
              Back
            </Button>
            <Button
              variant="primary"
              onClick={() => setStep(3)}
              disabled={!canProceedToStep3}
              className="flex-1"
            >
              Next: Name & Save
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Name and Save */}
      {step === 3 && (
        <div className="space-y-4">
          <div>
            <h3 className="font-serif text-lg mb-2 text-charcoal">Step 3: Name Your Meal</h3>
            <p className="text-sm text-slate">Give it a memorable name</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-charcoal mb-1">Meal Name *</label>
              <input
                type="text"
                value={mealName}
                onChange={(e) => setMealName(e.target.value)}
                placeholder="e.g., My Special Chicken Dinner"
                className="w-full px-3 py-2 border border-slate/30 rounded focus:border-sage focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm text-charcoal mb-1">Flavor Notes (optional)</label>
              <textarea
                value={flavorNote}
                onChange={(e) => setFlavorNote(e.target.value)}
                placeholder="Any cooking tips or flavor notes..."
                rows={3}
                className="w-full px-3 py-2 border border-slate/30 rounded text-sm focus:border-sage focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-3 p-3 rounded-lg border cursor-pointer hover:bg-slate/5">
              <input
                type="checkbox"
                checked={saveToRotation}
                onChange={(e) => setSaveToRotation(e.target.checked)}
                className="mt-1 w-4 h-4 rounded accent-sage"
              />
              <div className="flex-1">
                <div className="text-sm text-charcoal">Save to My Rotation</div>
                <div className="text-xs text-slate mt-1">
                  You'll be able to quickly select this meal in the future
                </div>
              </div>
            </label>
          </div>

          <div className="flex gap-2">
            <Button variant="tertiary" onClick={() => setStep(2)} className="flex-1">
              Back
            </Button>
            <Button
              variant="primary"
              onClick={handleSaveMeal}
              disabled={!canSave}
              className="flex-1"
            >
              {saveToRotation ? 'Save & Use Meal' : 'Use Meal'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
