import { UserSettings, RedListCategory } from '../types';
import { getRedListLabel } from '../utils/filters';
import { Button } from './Button';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
  settings: UserSettings;
  onUpdateSettings: (settings: UserSettings) => void;
}

const RED_LIST_OPTIONS: RedListCategory[] = [
  'sugar',
  'flour',
  'caffeine',
  'pork',
  'shellfish',
  'nightshades',
  'starchy_veggies',
  'nuts',
];

export function Settings({ isOpen, onClose, settings, onUpdateSettings }: SettingsProps) {
  if (!isOpen) return null;

  const handleToggleRedList = (category: RedListCategory) => {
    // Sugar and flour are global bans and cannot be toggled off
    if (category === 'sugar' || category === 'flour') return;

    const newRedList = settings.redList.includes(category)
      ? settings.redList.filter(c => c !== category)
      : [...settings.redList, category];

    onUpdateSettings({ ...settings, redList: newRedList });
  };

  const handleChangePlanType = (planType: 'woman' | 'man') => {
    onUpdateSettings({ ...settings, planType });
  };

  const handleChangeExportFormat = (exportFormat: 'standard' | 'shorthand') => {
    onUpdateSettings({ ...settings, exportFormat });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-cream w-full sm:max-w-lg sm:rounded-lg max-h-[85vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-slate/20">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-serif text-charcoal">Settings</h2>
            <button
              onClick={onClose}
              className="text-slate hover:text-charcoal text-2xl leading-none"
            >
              ×
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Plan Type */}
          <section>
            <h3 className="font-serif text-lg mb-3 text-charcoal">Plan Type</h3>
            <p className="text-sm text-slate mb-3">
              This determines default portion sizes for protein and other components.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => handleChangePlanType('woman')}
                className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
                  settings.planType === 'woman'
                    ? 'border-sage bg-sage/10 text-charcoal'
                    : 'border-slate/30 text-slate hover:border-slate/50'
                }`}
              >
                Woman's Plan
                <div className="text-xs mt-1 opacity-70">4oz protein (L/D)</div>
              </button>
              <button
                onClick={() => handleChangePlanType('man')}
                className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
                  settings.planType === 'man'
                    ? 'border-sage bg-sage/10 text-charcoal'
                    : 'border-slate/30 text-slate hover:border-slate/50'
                }`}
              >
                Man's Plan
                <div className="text-xs mt-1 opacity-70">6oz protein (L/D)</div>
              </button>
            </div>
          </section>

          {/* Red List */}
          <section>
            <h3 className="font-serif text-lg mb-3 text-charcoal">The Red List</h3>
            <p className="text-sm text-slate mb-4">
              Meals containing these ingredients will be hidden from your library.
            </p>
            <div className="space-y-2">
              {RED_LIST_OPTIONS.map(category => {
                const isGlobalBan = category === 'sugar' || category === 'flour';
                const isChecked = settings.redList.includes(category);

                return (
                  <label
                    key={category}
                    className={`flex items-start gap-3 p-3 rounded-lg border transition-colors ${
                      isGlobalBan
                        ? 'bg-slate/5 border-slate/20 cursor-not-allowed'
                        : isChecked
                        ? 'bg-terracotta/10 border-terracotta/30 cursor-pointer hover:bg-terracotta/15'
                        : 'bg-white border-slate/20 cursor-pointer hover:border-slate/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleToggleRedList(category)}
                      disabled={isGlobalBan}
                      className="mt-1 w-4 h-4 rounded accent-terracotta"
                    />
                    <div className="flex-1">
                      <div className="text-sm text-charcoal">
                        {getRedListLabel(category)}
                      </div>
                      {isGlobalBan && (
                        <div className="text-xs text-slate mt-1">
                          Required restriction
                        </div>
                      )}
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Export Format */}
          <section>
            <h3 className="font-serif text-lg mb-3 text-charcoal">Export Format</h3>
            <p className="text-sm text-slate mb-3">
              Choose how your daily commitment text is formatted.
            </p>
            <div className="space-y-2">
              <button
                onClick={() => handleChangeExportFormat('standard')}
                className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                  settings.exportFormat === 'standard'
                    ? 'border-sage bg-sage/10'
                    : 'border-slate/30 hover:border-slate/50'
                }`}
              >
                <div className="font-medium text-charcoal mb-1">Standard</div>
                <div className="text-xs text-slate">
                  Breakfast: Ingredient (qty), Ingredient (qty)...
                </div>
              </button>
              <button
                onClick={() => handleChangeExportFormat('shorthand')}
                className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                  settings.exportFormat === 'shorthand'
                    ? 'border-sage bg-sage/10'
                    : 'border-slate/30 hover:border-slate/50'
                }`}
              >
                <div className="font-medium text-charcoal mb-1">Shorthand</div>
                <div className="text-xs text-slate">
                  B: Ingredient, Ingredient...
                </div>
              </button>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate/20">
          <Button onClick={onClose} className="w-full">
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
