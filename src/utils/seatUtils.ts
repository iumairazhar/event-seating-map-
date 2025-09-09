import type { Seat, SeatStatus, SelectedSeat } from '../types';
import { PRICING, SEAT_COLORS } from '../constants';

/**
 * Calculate the price for a seat based on its tier
 */
export const calculateSeatPrice = (priceTier: number): number => {
  return priceTier * PRICING.TIER_MULTIPLIER + PRICING.BASE_PRICE;
};

/**
 * Calculate total price for an array of selected seats
 */
export const calculateTotalPrice = (selectedSeats: SelectedSeat[]): number => {
  return selectedSeats.reduce((total, { seat }) => {
    return total + calculateSeatPrice(seat.priceTier);
  }, 0);
};

/**
 * Get the appropriate color for a seat based on its status and selection state
 */
export const getSeatColor = (
  status: SeatStatus,
  isSelected: boolean,
  canSelect: boolean
): string => {
  if (isSelected) return SEAT_COLORS.SELECTED;

  switch (status) {
    case 'available':
      return canSelect ? SEAT_COLORS.AVAILABLE : '#6b7280';
    case 'reserved':
      return SEAT_COLORS.RESERVED;
    case 'sold':
      return SEAT_COLORS.SOLD;
    case 'held':
      return SEAT_COLORS.HELD;
    default:
      return '#6b7280';
  }
};

/**
 * Check if a seat can be selected
 */
export const canSeatBeSelected = (seat: Seat): boolean => {
  return seat.status === 'available';
};

/**
 * Generate ARIA label for a seat
 */
export const generateSeatAriaLabel = (
  seat: Seat,
  isSelected: boolean,
  isFocused: boolean
): string => {
  const parts = [
    `Seat ${seat.id}`,
    seat.status,
    isSelected ? 'selected' : '',
    isFocused ? 'focused' : '',
  ].filter(Boolean);

  return parts.join(', ');
};

/**
 * Generate detailed seat description for screen readers
 */
export const generateSeatDescription = (
  seat: Seat,
  sectionLabel: string,
  rowIndex: number
): string => {
  const price = calculateSeatPrice(seat.priceTier);
  return `${sectionLabel}, Row ${rowIndex}, Seat ${seat.col}, Price: $${price}, Status: ${seat.status}`;
};
