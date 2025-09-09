import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  saveSelectionsToStorage,
  loadSelectionsFromStorage,
  clearSelectionsFromStorage
} from '../storageUtils';
import { mockSelectedSeat } from '../../test/mockData';

describe('storageUtils', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('saveSelectionsToStorage', () => {
    it('saves selections to localStorage', () => {
      const selections = [mockSelectedSeat];
      saveSelectionsToStorage(selections);
      
      expect(localStorage.setItem).toHaveBeenCalledWith(
        'seating-map-selections',
        JSON.stringify(selections)
      );
    });

    it('handles storage errors gracefully', () => {
      const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      (localStorage.setItem as any).mockImplementation(() => {
        throw new Error('Storage error');
      });

      saveSelectionsToStorage([mockSelectedSeat]);
      expect(consoleSpy).toHaveBeenCalledWith('Failed to save seat selections:', expect.any(Error));
      
      consoleSpy.mockRestore();
    });
  });

  describe('loadSelectionsFromStorage', () => {
    it('loads selections from localStorage', () => {
      const selections = [mockSelectedSeat];
      (localStorage.getItem as any).mockReturnValue(JSON.stringify(selections));

      const result = loadSelectionsFromStorage();
      expect(result).toEqual(selections);
    });

    it('returns empty array when no data exists', () => {
      (localStorage.getItem as any).mockReturnValue(null);

      const result = loadSelectionsFromStorage();
      expect(result).toEqual([]);
    });

    it('handles invalid JSON gracefully', () => {
      const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      (localStorage.getItem as any).mockReturnValue('invalid json');

      const result = loadSelectionsFromStorage();
      expect(result).toEqual([]);
      expect(consoleSpy).toHaveBeenCalled();
      
      consoleSpy.mockRestore();
    });

    it('returns empty array for non-array data', () => {
      (localStorage.getItem as any).mockReturnValue(JSON.stringify({ not: 'array' }));

      const result = loadSelectionsFromStorage();
      expect(result).toEqual([]);
    });
  });

  describe('clearSelectionsFromStorage', () => {
    it('removes selections from localStorage', () => {
      clearSelectionsFromStorage();
      expect(localStorage.removeItem).toHaveBeenCalledWith('seating-map-selections');
    });
  });

});
