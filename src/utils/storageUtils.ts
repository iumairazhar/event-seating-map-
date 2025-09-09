import type { SelectedSeat } from '../types';
import { STORAGE_KEYS } from '../constants';

/**
 * Save selected seats to localStorage
 */
export const saveSelectionsToStorage = (selections: SelectedSeat[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.SEAT_SELECTIONS, JSON.stringify(selections));
  } catch (error) {
    console.warn('Failed to save seat selections:', error);
  }
};

/**
 * Load selected seats from localStorage
 */
export const loadSelectionsFromStorage = (): SelectedSeat[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.SEAT_SELECTIONS);
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn('Failed to load saved seat selections:', error);
    clearSelectionsFromStorage();
    return [];
  }
};

/**
 * Clear selected seats from localStorage
 */
export const clearSelectionsFromStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.SEAT_SELECTIONS);
  } catch (error) {
    console.warn('Failed to clear seat selections from storage:', error);
  }
};

/**
 * Check if there are any saved selections in localStorage
 */
export const hasSelectionsInStorage = (): boolean => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.SEAT_SELECTIONS);
    if (!saved) return false;

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length > 0;
  } catch {
    return false;
  }
};
