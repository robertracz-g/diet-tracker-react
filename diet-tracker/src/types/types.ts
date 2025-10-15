// src/types/types.ts

/**
 * @enum Category
 * @description Represents the different categories of food items.
 */
export enum Category {
  Fish = 'Fish',
  Meat = 'Meat',
  Veggies = 'Veggies',
  Fruit = 'Fruit',
  Dairy = 'Dairy',
  Grains = 'Grains',
  Sugar = 'Sugar',
  Alcohol = 'Alcohol',
  Other = 'Other',
}

/**
 * @interface FoodItem
 * @description Represents a single food item with its properties.
 */
export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  category: Category;
  // TODO: Add more properties like protein, carbs, fats, etc.
}

/**
 * @interface DiaryEntry
 * @description Represents a diary entry for a specific date, containing a list of food items.
 */
export interface DiaryEntry {
  date: string; // Stored in ISO 8601 format (e.g., '2024-07-20')
  foodItems: FoodItem[];
}
