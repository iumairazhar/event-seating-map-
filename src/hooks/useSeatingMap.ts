import { useState, useEffect, useCallback } from 'react';
import type { Venue, Seat, Section, Row, SelectedSeat, UseSeatingMapReturn } from '../types';
import { calculateTotalPrice } from '../utils/seatUtils';
import { 
  saveSelectionsToStorage, 
  loadSelectionsFromStorage, 
  clearSelectionsFromStorage 
} from '../utils/storageUtils';
import { APP_CONFIG } from '../constants';

export function useSeatingMap(): UseSeatingMapReturn {
  const [venue, setVenue] = useState<Venue | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<SelectedSeat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [wasRestoredFromStorage, setWasRestoredFromStorage] = useState(false);

  // Load venue data
  useEffect(() => {
    const loadVenue = async () => {
      try {
        const response = await fetch('/venue.json');
        if (!response.ok) {
          throw new Error('Failed to load venue data');
        }
        const venueData: Venue = await response.json();
        setVenue(venueData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    loadVenue();
  }, []);

  // Load selections from localStorage on mount
  useEffect(() => {
    const loadSavedSelections = () => {
      try {
        const saved = loadSelectionsFromStorage();
        if (saved.length > 0) {
          setSelectedSeats(saved);
          setWasRestoredFromStorage(true);
        }
      } finally {
        setIsInitialized(true);
      }
    };

    loadSavedSelections();
  }, []);

  // Save selections to localStorage (only after initialization)
  useEffect(() => {
    if (isInitialized) {
      saveSelectionsToStorage(selectedSeats);
    }
  }, [selectedSeats, isInitialized]);

  // Helper to find seat info
  const findSeatInfo = useCallback((seatId: string): { seat: Seat; section: Section; row: Row } | null => {
    if (!venue) return null;

    for (const section of venue.sections) {
      for (const row of section.rows) {
        const seat = row.seats.find(s => s.id === seatId);
        if (seat) {
          return { seat, section, row };
        }
      }
    }
    return null;
  }, [venue]);

  // Select/deselect a seat
  const toggleSeat = useCallback((seatId: string) => {
    const isSelected = selectedSeats.some(s => s.seat.id === seatId);

    if (isSelected) {
      // Deselect
      setSelectedSeats(prev => prev.filter(s => s.seat.id !== seatId));
    } else {
      // Select (max seats limit)
      if (selectedSeats.length >= APP_CONFIG.MAX_SEAT_SELECTION) {
        return; // Can't select more than max
      }

      const seatInfo = findSeatInfo(seatId);
      if (seatInfo && seatInfo.seat.status === 'available') {
        setSelectedSeats(prev => [...prev, seatInfo]);
      }
    }
  }, [selectedSeats, findSeatInfo]);

  // Check if seat is selected
  const isSeatSelected = useCallback((seatId: string): boolean => {
    return selectedSeats.some(s => s.seat.id === seatId);
  }, [selectedSeats]);

  // Get total price
  const getTotalPrice = useCallback((): number => {
    return calculateTotalPrice(selectedSeats);
  }, [selectedSeats]);

  // Clear all selections
  const clearSelections = useCallback((): void => {
    setSelectedSeats([]);
    setWasRestoredFromStorage(false);
    clearSelectionsFromStorage();
  }, []);

  // Hide the restoration message after a few seconds
  useEffect(() => {
    if (wasRestoredFromStorage) {
      const timer = setTimeout(() => {
        setWasRestoredFromStorage(false);
      }, APP_CONFIG.RESTORATION_MESSAGE_DURATION);
      
      return () => clearTimeout(timer);
    }
  }, [wasRestoredFromStorage]);

  return {
    venue,
    selectedSeats,
    loading,
    error,
    toggleSeat,
    isSeatSelected,
    getTotalPrice,
    clearSelections,
    wasRestoredFromStorage,
    canSelectMore: selectedSeats.length < APP_CONFIG.MAX_SEAT_SELECTION,
    isInitialized
  };
}
