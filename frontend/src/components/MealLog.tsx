import React from 'react';
import { Trash2 } from 'lucide-react';
import { MealLogEntry } from '../types/meal';

interface MealLogProps {
  entries: MealLogEntry[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export const MealLog: React.FC<MealLogProps> = ({ entries, onRemove, onClear }) => {
  const totalKcal = entries.reduce((sum, entry) => sum + entry.kcal, 0);

  if (entries.length === 0) {
    return (
      <div className="bg-amber-50 rounded-2xl p-6 text-center">
        <p className="text-amber-700">✨ No meals yet. Tap + to add</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-gray-800">📋 Today's Intake</h3>
        <button
          onClick={onClear}
          className="text-xs text-gray-400 hover:text-red-500 transition-colors"
        >
          Clear all
        </button>
      </div>
      
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {entries.map((entry) => (
          <div key={entry.id} className="flex justify-between items-center p-2 hover:bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <span>{entry.emoji}</span>
              <span className="text-gray-700">{entry.name}</span>
              <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full text-gray-600">
                {entry.kcal} kcal
              </span>
            </div>
            <button
              onClick={() => onRemove(entry.id)}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
      
      <div className="mt-3 pt-3 border-t border-gray-100 text-right">
        <span className="font-semibold text-green-700">Total: {totalKcal} kcal</span>
      </div>
    </div>
  );
};