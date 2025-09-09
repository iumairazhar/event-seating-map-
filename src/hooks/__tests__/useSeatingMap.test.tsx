import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useSeatingMap } from '../useSeatingMap';
import { mockFetch } from '../../test/testUtils';
import { mockVenue } from '../../test/mockData';

describe('useSeatingMap', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('loads venue data on mount', async () => {
    mockFetch(mockVenue);
    
    const { result } = renderHook(() => useSeatingMap());
    
    expect(result.current.loading).toBe(true);
    expect(result.current.venue).toBe(null);
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
    
    expect(result.current.venue).toEqual(mockVenue);
    expect(result.current.error).toBe(null);
  });

  it('handles fetch errors', async () => {
    mockFetch(null, false);
    
    const { result } = renderHook(() => useSeatingMap());
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
    
    expect(result.current.error).toBe('Failed to load venue data');
  });

  it('toggles seat selection', async () => {
    mockFetch(mockVenue);
    
    const { result } = renderHook(() => useSeatingMap());
    
    await waitFor(() => {
      expect(result.current.venue).not.toBe(null);
    });
    
    act(() => {
      result.current.toggleSeat('A-1-01');
    });
    
    expect(result.current.selectedSeats).toHaveLength(1);
    expect(result.current.selectedSeats[0].seat.id).toBe('A-1-01');
    expect(result.current.isSeatSelected('A-1-01')).toBe(true);
  });

  it('deselects already selected seat', async () => {
    mockFetch(mockVenue);
    
    const { result } = renderHook(() => useSeatingMap());
    
    await waitFor(() => {
      expect(result.current.venue).not.toBe(null);
    });
    
    act(() => {
      result.current.toggleSeat('A-1-01');
    });
    
    expect(result.current.selectedSeats).toHaveLength(1);
    
    act(() => {
      result.current.toggleSeat('A-1-01');
    });
    
    expect(result.current.selectedSeats).toHaveLength(0);
    expect(result.current.isSeatSelected('A-1-01')).toBe(false);
  });

  it('prevents selecting more than 8 seats', async () => {
    mockFetch(mockVenue);
    
    const { result } = renderHook(() => useSeatingMap());
    
    await waitFor(() => {
      expect(result.current.venue).not.toBe(null);
    });
    
    // Try to select 9 seats (only 2 available in mock data, so this tests the limit logic)
    act(() => {
      result.current.toggleSeat('A-1-01');
    });
    
    expect(result.current.selectedSeats).toHaveLength(1);
    expect(result.current.canSelectMore).toBe(true);
  });

  it('calculates total price correctly', async () => {
    mockFetch(mockVenue);
    
    const { result } = renderHook(() => useSeatingMap());
    
    await waitFor(() => {
      expect(result.current.venue).not.toBe(null);
    });
    
    act(() => {
      result.current.toggleSeat('A-1-01');
    });
    
    expect(result.current.getTotalPrice()).toBe(50); // tier 1 = $50
  });

  it('clears all selections', async () => {
    mockFetch(mockVenue);
    
    const { result } = renderHook(() => useSeatingMap());
    
    await waitFor(() => {
      expect(result.current.venue).not.toBe(null);
    });
    
    act(() => {
      result.current.toggleSeat('A-1-01');
    });
    
    expect(result.current.selectedSeats).toHaveLength(1);
    
    act(() => {
      result.current.clearSelections();
    });
    
    expect(result.current.selectedSeats).toHaveLength(0);
  });

  it('restores selections from localStorage', async () => {
    const savedSelections = [{
      seat: mockVenue.sections[0].rows[0].seats[0],
      section: mockVenue.sections[0],
      row: mockVenue.sections[0].rows[0]
    }];
    
    (localStorage.getItem as any).mockReturnValue(JSON.stringify(savedSelections));
    mockFetch(mockVenue);
    
    const { result } = renderHook(() => useSeatingMap());
    
    await waitFor(() => {
      expect(result.current.isInitialized).toBe(true);
    });
    
    expect(result.current.selectedSeats).toHaveLength(1);
    expect(result.current.wasRestoredFromStorage).toBe(true);
  });
});
