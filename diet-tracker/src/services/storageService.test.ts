// src/services/storageService.test.ts

import { LocalStorage } from './storageService';

// Mock localStorage for testing purposes
const localStorageMock = (() => {
  let store: { [key: string]: string } = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('LocalStorage', () => {
  const storage = new LocalStorage();
  const key = 'testKey';
  const value = { data: 'testValue' };

  afterEach(() => {
    localStorageMock.clear();
  });

  it('should set and get an item', async () => {
    await storage.setItem(key, value);
    const retrievedValue = await storage.getItem(key);
    expect(retrievedValue).toEqual(value);
  });

  it('should return null for a non-existent item', async () => {
    const retrievedValue = await storage.getItem('nonExistentKey');
    expect(retrievedValue).toBeNull();
  });



  it('should remove an item', async () => {
    await storage.setItem(key, value);
    await storage.removeItem(key);
    const retrievedValue = await storage.getItem(key);
    expect(retrievedValue).toBeNull();
  });

  it('should clear all items', async () => {
    await storage.setItem('key1', 'value1');
    await storage.setItem('key2', 'value2');
    await storage.clear();
    const value1 = await storage.getItem('key1');
    const value2 = await storage.getItem('key2');
    expect(value1).toBeNull();
    expect(value2).toBeNull();
  });
});
