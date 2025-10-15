// src/services/storageService.ts

/**
 * @interface IStorage
 * @description Defines the contract for a generic storage service.
 * All operations are asynchronous and return Promises.
 */
export interface IStorage {
  getItem<T>(key: string): Promise<T | null>;
  setItem<T>(key: string, value: T): Promise<void>;
  removeItem(key: string): Promise<void>;
  clear(): Promise<void>;
}

/**
 * @class LocalStorage
 * @description Implements the IStorage interface using the browser's localStorage.
 * Handles serialization and deserialization of data.
 * @implements {IStorage}
 */
export class LocalStorage implements IStorage {
  /**
   * @description Retrieves an item from localStorage.
   * @param {string} key - The key of the item to retrieve.
   * @returns {Promise<T | null>} - A Promise that resolves with the retrieved item, or null if not found.
   */
  async getItem<T>(key: string): Promise<T | null> {
    try {
      const item = localStorage.getItem(key);
      if (item === null) {
        return null;
      }
      return JSON.parse(item) as T;
    } catch (error) {
      console.error(`Error getting item from localStorage: ${error}`);
      return null;
    }
  }

  /**
   * @description Stores an item in localStorage.
   * @param {string} key - The key to store the item under.
   * @param {T} value - The value to store.
   * @returns {Promise<void>} - A Promise that resolves when the item is stored.
   */
  async setItem<T>(key: string, value: T): Promise<void> {
    try {
      const serializedValue = JSON.stringify(value);
      localStorage.setItem(key, serializedValue);
    } catch (error) {
      console.error(`Error setting item in localStorage: ${error}`);
    }
  }

  /**
   * @description Removes an item from localStorage.
   * @param {string} key - The key of the item to remove.
   * @returns {Promise<void>} - A Promise that resolves when the item is removed.
   */
  async removeItem(key: string): Promise<void> {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing item from localStorage: ${error}`);
    }
  }

  /**
   * @description Clears all items from localStorage.
   * @returns {Promise<void>} - A Promise that resolves when localStorage is cleared.
   */
  async clear(): Promise<void> {
    try {
      localStorage.clear();
    } catch (error) {
      console.error(`Error clearing localStorage: ${error}`);
    }
  }
}

// TODO: Add a factory function to create storage services based on environment or configuration.
// This will make it easier to switch between different storage implementations (e.g., localStorage, sessionStorage, or a REST API).
