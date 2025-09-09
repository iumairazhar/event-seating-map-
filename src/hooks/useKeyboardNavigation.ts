import { useEffect, useRef, useState, useCallback } from 'react';
import type { Venue, Seat, UseKeyboardNavigationReturn } from '../types';
import { KEYBOARD } from '../constants';

interface UseKeyboardNavigationProps {
  venue: Venue | null;
  onSeatSelect: (seatId: string) => void;
}

export function useKeyboardNavigation({ venue, onSeatSelect }: UseKeyboardNavigationProps): UseKeyboardNavigationReturn {
  const [focusedSeatId, setFocusedSeatId] = useState<string | null>(null);
  const mapRef = useRef<SVGSVGElement | null>(null);

  // Get all seats in a flat array for easier navigation
  const getAllSeats = useCallback((): Seat[] => {
    if (!venue) return [];
    return venue.sections.flatMap(section =>
      section.rows.flatMap(row => row.seats)
    );
  }, [venue]);

  // Find seat by coordinates (for arrow key navigation)
  const findNearestSeat = (currentSeat: Seat, direction: 'up' | 'down' | 'left' | 'right'): Seat | null => {
    const allSeats = getAllSeats();
    const threshold = 20; // Distance threshold for considering seats in the same row/column

    let candidates: Seat[] = [];

    switch (direction) {
      case 'up':
        candidates = allSeats.filter(seat => 
          seat.y < currentSeat.y && Math.abs(seat.x - currentSeat.x) <= threshold
        );
        return candidates.reduce((closest, seat) => 
          !closest || seat.y > closest.y ? seat : closest
        , null as Seat | null);

      case 'down':
        candidates = allSeats.filter(seat => 
          seat.y > currentSeat.y && Math.abs(seat.x - currentSeat.x) <= threshold
        );
        return candidates.reduce((closest, seat) => 
          !closest || seat.y < closest.y ? seat : closest
        , null as Seat | null);

      case 'left':
        candidates = allSeats.filter(seat => 
          seat.x < currentSeat.x && Math.abs(seat.y - currentSeat.y) <= threshold
        );
        return candidates.reduce((closest, seat) => 
          !closest || seat.x > closest.x ? seat : closest
        , null as Seat | null);

      case 'right':
        candidates = allSeats.filter(seat => 
          seat.x > currentSeat.x && Math.abs(seat.y - currentSeat.y) <= threshold
        );
        return candidates.reduce((closest, seat) => 
          !closest || seat.x < closest.x ? seat : closest
        , null as Seat | null);

      default:
        return null;
    }
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Only handle keyboard events when the SVG map is focused
      if (!venue || !mapRef.current || document.activeElement !== mapRef.current) return;

      const allSeats = getAllSeats();
      const currentSeat = allSeats.find(seat => seat.id === focusedSeatId);
      if (!currentSeat) return;

      let nextSeat: Seat | null = null;

      switch (event.key) {
        case KEYBOARD.ARROW_UP:
          event.preventDefault();
          nextSeat = findNearestSeat(currentSeat, 'up');
          break;
        case KEYBOARD.ARROW_DOWN:
          event.preventDefault();
          nextSeat = findNearestSeat(currentSeat, 'down');
          break;
        case KEYBOARD.ARROW_LEFT:
          event.preventDefault();
          nextSeat = findNearestSeat(currentSeat, 'left');
          break;
        case KEYBOARD.ARROW_RIGHT:
          event.preventDefault();
          nextSeat = findNearestSeat(currentSeat, 'right');
          break;
        case KEYBOARD.ENTER:
        case KEYBOARD.SPACE:
          event.preventDefault();
          if (focusedSeatId) {
            onSeatSelect(focusedSeatId);
          }
          break;
      }

      if (nextSeat) {
        setFocusedSeatId(nextSeat.id);
      }
    };

    const mapElement = mapRef.current;
    if (mapElement) {
      mapElement.addEventListener('keydown', handleKeyDown);
      return () => mapElement.removeEventListener('keydown', handleKeyDown);
    }
  }, [venue, focusedSeatId, onSeatSelect, getAllSeats]);

  // Initialize focus to first available seat and focus the SVG
  useEffect(() => {
    if (venue && !focusedSeatId) {
      const allSeats = getAllSeats();
      const firstAvailable = allSeats.find(seat => seat.status === 'available');
      if (firstAvailable) {
        setFocusedSeatId(firstAvailable.id);
        // Auto-focus the SVG map for keyboard navigation
        setTimeout(() => {
          if (mapRef.current) {
            mapRef.current.focus();
          }
        }, 100);
      }
    }
  }, [venue, focusedSeatId, getAllSeats]);

  return {
    focusedSeatId,
    setFocusedSeatId,
    mapRef
  };
}
