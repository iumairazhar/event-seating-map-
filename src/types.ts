// Core domain types
export type SeatStatus = 'available' | 'reserved' | 'sold' | 'held';

export interface Coordinates {
  x: number;
  y: number;
}

export interface Dimensions {
  width: number;
  height: number;
}

export interface Transform extends Coordinates {
  scale: number;
}

export interface Seat {
  readonly id: string;
  readonly col: number;
  readonly x: number;
  readonly y: number;
  readonly priceTier: number;
  readonly status: SeatStatus;
}

export interface Row {
  readonly index: number;
  readonly seats: readonly Seat[];
}

export interface Section {
  readonly id: string;
  readonly label: string;
  readonly transform: Transform;
  readonly rows: readonly Row[];
}

export interface Venue {
  readonly venueId: string;
  readonly name: string;
  readonly map: Dimensions;
  readonly sections: readonly Section[];
}

export interface SelectedSeat {
  readonly seat: Seat;
  readonly section: Section;
  readonly row: Row;
}

// Component prop types
export interface SeatProps {
  seat: Seat;
  isSelected: boolean;
  isFocused?: boolean;
  canSelect: boolean;
  onToggle: (seatId: string) => void;
  onFocus?: (seatId: string) => void;
}

// Hook return types
export interface UseSeatingMapReturn {
  venue: Venue | null;
  selectedSeats: SelectedSeat[];
  loading: boolean;
  error: string | null;
  isInitialized: boolean;
  wasRestoredFromStorage: boolean;
  canSelectMore: boolean;
  toggleSeat: (seatId: string) => void;
  isSeatSelected: (seatId: string) => boolean;
  getTotalPrice: () => number;
  clearSelections: () => void;
}

export interface UseKeyboardNavigationReturn {
  focusedSeatId: string | null;
  setFocusedSeatId: (seatId: string) => void;
  mapRef: React.RefObject<SVGSVGElement | null>;
}

// Virtualization types
export interface ViewBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SeatWithPosition {
  seat: Seat;
  section: Section;
  row: Row;
  worldX: number;
  worldY: number;
}

export interface VirtualizationStats {
  totalSeats: number;
  visibleSeats: number;
  culledSeats: number;
  cullingRatio: number;
}
