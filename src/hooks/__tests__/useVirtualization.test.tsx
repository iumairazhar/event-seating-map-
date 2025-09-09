import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useVirtualization } from '../useVirtualization';
import { createMockVenue } from '../../test/mockData';

describe('useVirtualization', () => {
  it('returns all seats for small venues', () => {
    const smallVenue = createMockVenue(16); // Under threshold
    
    const { result } = renderHook(() => 
      useVirtualization({ venue: smallVenue })
    );
    
    expect(result.current.visibleSeats).toHaveLength(16);
    expect(result.current.stats.totalSeats).toBe(16);
    expect(result.current.stats.culledSeats).toBe(0);
    expect(result.current.stats.cullingRatio).toBe(0);
  });

  it('handles null venue gracefully', () => {
    const { result } = renderHook(() => 
      useVirtualization({ venue: null })
    );
    
    expect(result.current.visibleSeats).toHaveLength(0);
    expect(result.current.stats.totalSeats).toBe(0);
  });

  it('calculates correct world coordinates', () => {
    const venue = createMockVenue(4);
    
    const { result } = renderHook(() => 
      useVirtualization({ venue })
    );
    
    const firstSeat = result.current.visibleSeats[0];
    expect(firstSeat.worldX).toBe(firstSeat.seat.x + firstSeat.section.transform.x);
    expect(firstSeat.worldY).toBe(firstSeat.seat.y + firstSeat.section.transform.y);
  });

  it('provides accurate performance stats', () => {
    const venue = createMockVenue(100);
    
    const { result } = renderHook(() => 
      useVirtualization({ venue })
    );
    
    const { stats } = result.current;
    expect(stats.totalSeats).toBe(100);
    expect(stats.visibleSeats).toBeLessThanOrEqual(stats.totalSeats);
    expect(stats.culledSeats).toBe(stats.totalSeats - stats.visibleSeats);
    expect(stats.cullingRatio).toBeGreaterThanOrEqual(0);
    expect(stats.cullingRatio).toBeLessThanOrEqual(100);
  });
});
