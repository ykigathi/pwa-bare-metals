import React from 'react';
import { Plus } from 'lucide-react';
import { Meal, MealLogEntry } from '../types/meal';

interface MealCardProps {
  meal: Meal;
  onAdd: (entry: MealLogEntry) => void;
}

export const MealCard: React.FC<MealCardProps> = ({ meal, onAdd }) => {
  const handleAdd = () => {
    const entry: MealLogEntry = {
      id: `${Date.now()}-${Math.random()}`,
      mealId: meal.id,
      name: meal.name,
      emoji: meal.emoji,
      kcal: meal.kcal,
      timestamp: Date.now(),
    };
    onAdd(entry);
    
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(10);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-4 mb-3 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{meal.emoji}</span>
          <h3 className="font-semibold text-gray-800">{meal.name}</h3>
        </div>
        <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600">
          {meal.timeSuggestion}
        </span>
      </div>
      <p className="text-gray-500 text-sm mb-3">{meal.desc}</p>
      <div className="flex justify-between items-center">
        <span className="text-sm bg-green-50 px-3 py-1 rounded-full text-green-700 font-medium">
          🔥 {meal.kcal} kcal
        </span>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1 text-green-600 hover:text-green-700 transition-colors"
        >
          <Plus size={20} />
          <span className="text-sm">add</span>
        </button>
      </div>
    </div>
  );
};