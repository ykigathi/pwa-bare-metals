import React, { useState, useEffect } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { MealCard } from './components/MealCard';
import { MealLog } from './components/MealLog';
import { InstallPrompt } from './components/InstallPrompt';
import { MEAL_LIBRARY, MealLogEntry } from './types/meal';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [logEntries, setLogEntries] = useLocalStorage<MealLogEntry[]>('baremeal_log', []);

  const addMeal = (entry: MealLogEntry) => {
    setLogEntries([...logEntries, entry]);
  };

  const removeMeal = (id: string) => {
    setLogEntries(logEntries.filter(entry => entry.id !== id));
  };

  const clearAll = () => {
    if (window.confirm('Clear all meals from today?')) {
      setLogEntries([]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <UtensilsCrossed size={48} className="text-green-600" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent">
            Bare Meal
          </h1>
          <p className="text-gray-500 text-sm mt-1">minimal · honest · track what you eat</p>
        </div>

        {/* Meal Grid */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">🍽️ Add a meal</h2>
          {MEAL_LIBRARY.map(meal => (
            <MealCard key={meal.id} meal={meal} onAdd={addMeal} />
          ))}
        </div>

        {/* Log Section */}
        <MealLog entries={logEntries} onRemove={removeMeal} onClear={clearAll} />

        {/* Footer */}
        <div className="text-center text-xs text-gray-400 mt-6">
          Bare Meal PWA — works offline · installable
        </div>
      </div>
      
      <InstallPrompt />
    </div>
  );
}

export default App;