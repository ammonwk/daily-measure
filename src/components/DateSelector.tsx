import { DateView } from '../types';
import { formatDateDisplay, getToday, addDays, getShortDayName, isToday } from '../utils/dates';
import { Button } from './Button';

interface DateSelectorProps {
  currentView: DateView;
  onViewChange: (view: DateView) => void;
  selectedDate: string;
  onDateChange: (date: string) => void;
  availableDates: string[];
}

export function DateSelector({
  currentView,
  onViewChange,
  selectedDate,
  onDateChange,
  availableDates,
}: DateSelectorProps) {
  const today = getToday();

  const handlePrevDate = () => {
    const currentIndex = availableDates.indexOf(selectedDate);
    if (currentIndex > 0) {
      onDateChange(availableDates[currentIndex - 1]);
    } else if (currentView === 'week') {
      // Navigate to previous week
      const newDate = addDays(selectedDate, -7);
      onDateChange(newDate);
    }
  };

  const handleNextDate = () => {
    const currentIndex = availableDates.indexOf(selectedDate);
    if (currentIndex < availableDates.length - 1) {
      onDateChange(availableDates[currentIndex + 1]);
    } else if (currentView === 'week') {
      // Navigate to next week
      const newDate = addDays(selectedDate, 7);
      onDateChange(newDate);
    }
  };

  const canGoPrev = () => {
    if (currentView === 'today') return false;
    const currentIndex = availableDates.indexOf(selectedDate);
    return currentIndex > 0 || currentView === 'week';
  };

  const canGoNext = () => {
    if (currentView === 'today') return false;
    const currentIndex = availableDates.indexOf(selectedDate);
    return currentIndex < availableDates.length - 1 || currentView === 'week';
  };

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm mb-6">
      {/* View Mode Selector */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => onViewChange('today')}
          className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
            currentView === 'today'
              ? 'bg-sage text-white'
              : 'bg-slate/10 text-charcoal hover:bg-slate/20'
          }`}
        >
          Today Only
        </button>
        <button
          onClick={() => onViewChange('three-day')}
          className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
            currentView === 'three-day'
              ? 'bg-sage text-white'
              : 'bg-slate/10 text-charcoal hover:bg-slate/20'
          }`}
        >
          3-Day View
        </button>
        <button
          onClick={() => onViewChange('week')}
          className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
            currentView === 'week'
              ? 'bg-sage text-white'
              : 'bg-slate/10 text-charcoal hover:bg-slate/20'
          }`}
        >
          Week View
        </button>
      </div>

      {/* Date Navigation */}
      {currentView !== 'today' && (
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevDate}
            disabled={!canGoPrev()}
            className="p-2 rounded-full hover:bg-slate/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex-1 text-center">
            {currentView === 'three-day' && (
              <div className="flex justify-center gap-2">
                {availableDates.map(date => (
                  <button
                    key={date}
                    onClick={() => onDateChange(date)}
                    className={`px-4 py-2 rounded-lg text-sm transition-all ${
                      date === selectedDate
                        ? 'bg-sage text-white font-medium'
                        : isToday(date)
                        ? 'bg-terracotta/10 text-charcoal border border-terracotta/30'
                        : 'bg-slate/5 text-slate hover:bg-slate/10'
                    }`}
                  >
                    <div className="text-xs">{getShortDayName(date)}</div>
                    <div className="font-medium">{formatDateDisplay(date)}</div>
                  </button>
                ))}
              </div>
            )}

            {currentView === 'week' && (
              <div className="grid grid-cols-7 gap-1">
                {availableDates.map(date => (
                  <button
                    key={date}
                    onClick={() => onDateChange(date)}
                    className={`px-2 py-3 rounded-lg text-xs transition-all ${
                      date === selectedDate
                        ? 'bg-sage text-white font-medium'
                        : isToday(date)
                        ? 'bg-terracotta/10 text-charcoal border border-terracotta/30'
                        : 'bg-slate/5 text-slate hover:bg-slate/10'
                    }`}
                  >
                    <div className="text-[10px] opacity-70">{getShortDayName(date)}</div>
                    <div className="font-medium">{parseDate(date).getDate()}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={handleNextDate}
            disabled={!canGoNext()}
            className="p-2 rounded-full hover:bg-slate/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}

      {/* Today's Date Display for Today-Only View */}
      {currentView === 'today' && (
        <div className="text-center">
          <div className="text-sm text-slate mb-1">Currently viewing</div>
          <div className="font-serif text-lg text-charcoal">{formatDateDisplay(today)}</div>
        </div>
      )}

      {/* Jump to Today Button */}
      {!isToday(selectedDate) && currentView !== 'today' && (
        <div className="mt-4 flex justify-center">
          <Button variant="tertiary" size="sm" onClick={() => onDateChange(today)}>
            Jump to Today
          </Button>
        </div>
      )}
    </div>
  );
}

function parseDate(dateString: string): Date {
  return new Date(dateString + 'T00:00:00');
}
