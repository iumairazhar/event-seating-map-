import type { Venue, Seat, Row, Section, SelectedSeat } from '../types';

export const mockSeat: Seat = {
  id: 'A-1-01',
  col: 1,
  x: 100,
  y: 100,
  priceTier: 1,
  status: 'available'
};

export const mockReservedSeat: Seat = {
  id: 'A-1-02',
  col: 2,
  x: 130,
  y: 100,
  priceTier: 1,
  status: 'reserved'
};

export const mockRow: Row = {
  index: 1,
  seats: [mockSeat, mockReservedSeat]
};

export const mockSection: Section = {
  id: 'A',
  label: 'Lower Bowl A',
  transform: { x: 0, y: 0, scale: 1 },
  rows: [mockRow]
};

export const mockVenue: Venue = {
  venueId: 'test-arena',
  name: 'Test Arena',
  map: { width: 800, height: 600 },
  sections: [mockSection]
};

export const mockSelectedSeat: SelectedSeat = {
  seat: mockSeat,
  section: mockSection,
  row: mockRow
};

export const createMockVenue = (seatCount: number = 16): Venue => {
  const sections: Section[] = [];
  let seatId = 1;

  for (let s = 0; s < 2; s++) {
    const rows: Row[] = [];
    for (let r = 0; r < 2; r++) {
      const seats: Seat[] = [];
      for (let c = 0; c < seatCount / 4; c++) {
        seats.push({
          id: `S${s}-R${r}-${c.toString().padStart(2, '0')}`,
          col: c + 1,
          x: 100 + c * 30,
          y: 100 + r * 30,
          priceTier: s + 1,
          status: seatId % 10 === 0 ? 'reserved' : 'available'
        });
        seatId++;
      }
      rows.push({ index: r + 1, seats });
    }
    sections.push({
      id: `S${s}`,
      label: `Section ${s + 1}`,
      transform: { x: s * 200, y: 0, scale: 1 },
      rows
    });
  }

  return {
    venueId: 'mock-venue',
    name: 'Mock Test Venue',
    map: { width: 800, height: 600 },
    sections
  };
};
