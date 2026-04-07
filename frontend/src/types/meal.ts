export interface Meal {
  id: number;
  name: string;
  emoji: string;
  kcal: number;
  desc: string;
  timeSuggestion: string;
}

export interface MealLogEntry {
  id: string;
  mealId: number;
  name: string;
  emoji: string;
  kcal: number;
  timestamp: number;
}

export const MEAL_LIBRARY: Meal[] = [
  { id: 1, name: "Oatmeal", emoji: "🥣", kcal: 280, desc: "Rolled oats + banana, simple fuel", timeSuggestion: "breakfast" },
  { id: 2, name: "Rice & Beans", emoji: "🍚", kcal: 390, desc: "White rice, black beans, lime", timeSuggestion: "lunch" },
  { id: 3, name: "Grilled Chicken", emoji: "🍗", kcal: 320, desc: "Lean breast, herbs, lemon", timeSuggestion: "dinner" },
  { id: 4, name: "Green Salad", emoji: "🥗", kcal: 120, desc: "Lettuce, cucumber, olive oil", timeSuggestion: "side" },
  { id: 5, name: "Apple & PB", emoji: "🍎", kcal: 210, desc: "Crunchy apple + peanut butter", timeSuggestion: "snack" },
  { id: 6, name: "Greek Yogurt", emoji: "🥄", kcal: 150, desc: "Plain yogurt, small honey", timeSuggestion: "breakfast" }
];