import { useState, useEffect, useMemo } from 'react';
import type { Venue, ViewBox, SeatWithPosition, VirtualizationStats } from '../types';
import { APP_CONFIG } from '../constants';

interface UseVirtualizationProps {
  venue: Venue | null;
}

export function useVirtualization({ venue }: UseVirtualizationProps) {
  const [viewBox, setViewBox] = useState<ViewBox>({ x: 0, y: 0, width: 1024, height: 768 });
  const [scale, setScale] = useState(1);

  // Update viewbox when venue changes
  useEffect(() => {
    if (venue) {
      setViewBox({
        x: 0,
        y: 0,
        width: venue.map.width,
        height: venue.map.height
      });
    }
  }, [venue]);

  // Get all seats in a flat array with position data
  const allSeats = useMemo((): SeatWithPosition[] => {
    if (!venue) return [];
    
    const seats: SeatWithPosition[] = [];

    venue.sections.forEach(section => {
      section.rows.forEach(row => {
        row.seats.forEach(seat => {
          seats.push({
            seat,
            section,
            row,
            worldX: seat.x + section.transform.x,
            worldY: seat.y + section.transform.y
          });
        });
      });
    });

    return seats;
  }, [venue]);

  // Calculate visible seats based on current viewport
  const visibleSeats = useMemo((): SeatWithPosition[] => {
    if (!venue || allSeats.length === 0) return [];

    // For small venues, show all seats
    if (allSeats.length < APP_CONFIG.VIRTUALIZATION_THRESHOLD) {
      return allSeats;
    }

    // For large venues, use viewport culling
    const buffer = APP_CONFIG.VIEWPORT_BUFFER;
    const visibleArea = {
      left: viewBox.x - buffer,
      right: viewBox.x + viewBox.width + buffer,
      top: viewBox.y - buffer,
      bottom: viewBox.y + viewBox.height + buffer
    };

    return allSeats.filter(({ worldX, worldY }) => 
      worldX >= visibleArea.left &&
      worldX <= visibleArea.right &&
      worldY >= visibleArea.top &&
      worldY <= visibleArea.bottom
    );
  }, [allSeats, viewBox]);

  // Performance stats
  const stats = useMemo((): VirtualizationStats => ({
    totalSeats: allSeats.length,
    visibleSeats: visibleSeats.length,
    culledSeats: allSeats.length - visibleSeats.length,
    cullingRatio: allSeats.length > 0 ? (1 - visibleSeats.length / allSeats.length) * 100 : 0
  }), [allSeats.length, visibleSeats.length]);

  return {
    viewBox,
    setViewBox,
    scale,
    setScale,
    visibleSeats,
    allSeats,
    stats
  };
}
