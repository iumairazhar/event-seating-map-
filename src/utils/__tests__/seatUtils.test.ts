import { describe, it, expect } from 'vitest';
import {
  calculateTotalPrice,
  getSeatColor,
  canSeatBeSelected,
  generateSeatAriaLabel,
  generateSeatDescription
} from '../seatUtils';
import { mockSeat, mockReservedSeat, mockSelectedSeat } from '../../test/mockData';

describe('seatUtils', () => {

  describe('calculateTotalPrice', () => {
    it('calculates total price for multiple seats', () => {
      const selectedSeats = [mockSelectedSeat];
      expect(calculateTotalPrice(selectedSeats)).toBe(50);
    });

    it('returns 0 for empty selection', () => {
      expect(calculateTotalPrice([])).toBe(0);
    });
  });

  describe('getSeatColor', () => {
    it('returns selected color when seat is selected', () => {
      expect(getSeatColor('available', true, true)).toBe('#8b5cf6');
    });

    it('returns available color when seat is available and can select', () => {
      expect(getSeatColor('available', false, true)).toBe('#22c55e');
    });

    it('returns gray when seat is available but cannot select more', () => {
      expect(getSeatColor('available', false, false)).toBe('#6b7280');
    });

    it('returns correct colors for different statuses', () => {
      expect(getSeatColor('reserved', false, true)).toBe('#f59e0b');
      expect(getSeatColor('sold', false, true)).toBe('#ef4444');
      expect(getSeatColor('held', false, true)).toBe('#3b82f6');
    });
  });

  describe('canSeatBeSelected', () => {
    it('returns true for available seats', () => {
      expect(canSeatBeSelected(mockSeat)).toBe(true);
    });

    it('returns false for non-available seats', () => {
      expect(canSeatBeSelected(mockReservedSeat)).toBe(false);
    });
  });

  describe('generateSeatAriaLabel', () => {
    it('generates basic aria label', () => {
      const label = generateSeatAriaLabel(mockSeat, false, false);
      expect(label).toBe('Seat A-1-01, available');
    });

    it('includes selected state in aria label', () => {
      const label = generateSeatAriaLabel(mockSeat, true, false);
      expect(label).toBe('Seat A-1-01, available, selected');
    });

    it('includes focused state in aria label', () => {
      const label = generateSeatAriaLabel(mockSeat, false, true);
      expect(label).toBe('Seat A-1-01, available, focused');
    });
  });

  describe('generateSeatDescription', () => {
    it('generates complete seat description', () => {
      const description = generateSeatDescription(mockSeat, 'Lower Bowl A', 1);
      expect(description).toBe('Lower Bowl A, Row 1, Seat 1, Price: $50, Status: available');
    });
  });
});
