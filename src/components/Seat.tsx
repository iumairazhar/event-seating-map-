import React from 'react';
import type { SeatProps } from '../types';
import { getSeatColor, canSeatBeSelected, generateSeatAriaLabel } from '../utils/seatUtils';
import { KEYBOARD, ARIA, SEAT_COLORS } from '../constants';

export const Seat = React.memo<SeatProps>(function Seat({ 
  seat, 
  isSelected, 
  onToggle, 
  canSelect, 
  isFocused = false, 
  onFocus 
}) {
  const handleClick = React.useCallback(() => {
    if (canSeatBeSelected(seat) || isSelected) {
      onToggle(seat.id);
    }
  }, [seat, isSelected, onToggle]);

  const handleFocus = React.useCallback(() => {
    onFocus?.(seat.id);
  }, [onFocus, seat.id]);

  const handleKeyDown = React.useCallback((event: React.KeyboardEvent) => {
    if (event.key === KEYBOARD.ENTER || event.key === KEYBOARD.SPACE) {
      event.preventDefault();
      if (canSeatBeSelected(seat) || isSelected) {
        onToggle(seat.id);
      }
    }
  }, [seat, isSelected, onToggle]);

  const isClickable = canSeatBeSelected(seat) || isSelected;
  const fillColor = getSeatColor(seat.status, isSelected, canSelect);
  const ariaLabel = generateSeatAriaLabel(seat, isSelected, isFocused);

  return (
    <circle
      cx={seat.x}
      cy={seat.y}
      r={12}
      fill={fillColor}
      stroke={isFocused ? '#3b82f6' : isSelected ? SEAT_COLORS.FOCUS_BORDER : 'none'}
      strokeWidth={isFocused ? '4' : isSelected ? '2' : '0'}
      strokeDasharray={isFocused && !isSelected ? '6,3' : 'none'}
      style={{
        cursor: isClickable ? 'pointer' : 'not-allowed',
        transition: 'all 0.2s ease',
        filter: isFocused ? 'brightness(1.3) drop-shadow(0 0 8px #3b82f6)' : 'none'
      }}
      onClick={handleClick}
      onFocus={handleFocus}
      onKeyDown={handleKeyDown}
      tabIndex={isClickable ? 0 : -1}
      role={ARIA.SEAT_ROLE}
      data-seat-id={seat.id}
      aria-label={ariaLabel}
      aria-pressed={isSelected}
      aria-describedby={`seat-${seat.id}-details`}
    />
  );
});
