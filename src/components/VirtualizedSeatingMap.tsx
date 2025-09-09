import React, { useMemo, useCallback } from 'react';
import { useVirtualization } from '../hooks/useVirtualization';
import { Seat } from './Seat';
import type { Venue } from '../types';
import { generateSeatDescription } from '../utils/seatUtils';

interface VirtualizedSeatingMapProps {
  venue: Venue;
  focusedSeatId: string | null;
  isSeatSelected: (seatId: string) => boolean;
  toggleSeat: (seatId: string) => void;
  setFocusedSeatId: (seatId: string) => void;
  canSelectMore: boolean;
}

export const VirtualizedSeatingMap = React.memo(function VirtualizedSeatingMap({
  venue,
  focusedSeatId,
  isSeatSelected,
  toggleSeat,
  setFocusedSeatId,
  canSelectMore
}: VirtualizedSeatingMapProps) {
  const { visibleSeats, stats } = useVirtualization({
    venue
  });

  // Memoize seat toggle handler to prevent unnecessary re-renders
  const handleSeatToggle = useCallback((seatId: string) => {
    toggleSeat(seatId);
  }, [toggleSeat]);

  // Memoize seat focus handler
  const handleSeatFocus = useCallback((seatId: string) => {
    setFocusedSeatId(seatId);
  }, [setFocusedSeatId]);

  // Memoize visible seat components
  const seatComponents = useMemo(() => {
    return visibleSeats.map(({ seat }) => (
      <Seat
        key={seat.id}
        seat={seat}
        isSelected={isSeatSelected(seat.id)}
        onToggle={handleSeatToggle}
        canSelect={canSelectMore}
        isFocused={focusedSeatId === seat.id}
        onFocus={handleSeatFocus}
      />
    ));
  }, [visibleSeats, isSeatSelected, handleSeatToggle, canSelectMore, focusedSeatId, handleSeatFocus]);

  // Memoize section labels (only for sections that have visible seats)
  const sectionLabels = useMemo(() => {
    const visibleSections = new Set(visibleSeats.map(({ section }) => section.id));
    
    return venue.sections
      .filter(section => visibleSections.has(section.id))
      .map(section => (
        <text
          key={`label-${section.id}`}
          x={section.transform.x + 50}
          y={section.transform.y + 30}
          fill="#9ca3af"
          fontSize="14"
          fontWeight="bold"
        >
          {section.label}
        </text>
      ));
  }, [venue.sections, visibleSeats]);

  // Memoize hidden seat details (only for visible seats)
  const seatDetails = useMemo(() => {
    return visibleSeats.map(({ seat, section, row }) => (
      <text
        key={`${seat.id}-details`}
        id={`seat-${seat.id}-details`}
        style={{ display: 'none' }}
      >
        {generateSeatDescription(seat, section.label, row.index)}
      </text>
    ));
  }, [visibleSeats]);

  return (
    <>
      {/* Performance stats for development */}
      {import.meta.env.DEV && (
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: 'rgba(0,0,0,0.8)',
          color: '#10b981',
          padding: '0.5rem',
          borderRadius: '4px',
          fontSize: '0.75rem',
          fontFamily: 'monospace',
          zIndex: 1000
        }}>
          <div>Total: {stats.totalSeats}</div>
          <div>Visible: {stats.visibleSeats}</div>
          <div>Culled: {stats.culledSeats}</div>
          <div>Ratio: {stats.cullingRatio.toFixed(1)}%</div>
        </div>
      )}

      {/* Section labels */}
      <g key="section-labels">
        {sectionLabels}
      </g>

      {/* Visible seats only */}
      <g key="seats">
        {seatComponents}
      </g>

      {/* Hidden seat details for screen readers */}
      <g key="seat-details" style={{ display: 'none' }}>
        {seatDetails}
      </g>
    </>
  );
});
