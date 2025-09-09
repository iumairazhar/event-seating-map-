// Application constants
export const APP_CONFIG = {
  MAX_SEAT_SELECTION: 8,
  SEAT_RADIUS: {
    DEFAULT: 12,
    MOBILE: 16,
  },
  VIRTUALIZATION_THRESHOLD: 1000,
  RESTORATION_MESSAGE_DURATION: 3000,
  VIEWPORT_BUFFER: 100,
} as const;

// Storage keys
export const STORAGE_KEYS = {
  SEAT_SELECTIONS: 'seating-map-selections',
} as const;

// Seat pricing
export const PRICING = {
  BASE_PRICE: 25,
  TIER_MULTIPLIER: 25,
} as const;

// Colors
export const SEAT_COLORS = {
  AVAILABLE: '#22c55e',
  SELECTED: '#8b5cf6',
  RESERVED: '#f59e0b',
  SOLD: '#ef4444',
  HELD: '#3b82f6',
  FOCUS_BORDER: '#ffffff',
} as const;

// Keyboard navigation
export const KEYBOARD = {
  ENTER: 'Enter',
  SPACE: ' ',
  ARROW_UP: 'ArrowUp',
  ARROW_DOWN: 'ArrowDown',
  ARROW_LEFT: 'ArrowLeft',
  ARROW_RIGHT: 'ArrowRight',
} as const;

// Accessibility
export const ARIA = {
  SEAT_ROLE: 'button',
  MAP_ROLE: 'application',
  STATUS_ROLE: 'status',
} as const;
