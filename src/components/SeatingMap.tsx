import React from 'react';
import { useSeatingMap } from '../hooks/useSeatingMap';
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';
import { VirtualizedSeatingMap } from './VirtualizedSeatingMap';
import './SeatingMap.css';

export const SeatingMap = React.memo(function SeatingMap() {
  const {
    venue,
    selectedSeats,
    loading,
    error,
    toggleSeat,
    isSeatSelected,
    getTotalPrice,
    clearSelections,
    wasRestoredFromStorage,
    canSelectMore
  } = useSeatingMap();

  const {
    focusedSeatId,
    setFocusedSeatId,
    mapRef
  } = useKeyboardNavigation({
    venue,
    onSeatSelect: toggleSeat
  });

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        Loading venue...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: '#ef4444' }}>
        Error: {error}
      </div>
    );
  }

  if (!venue) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        No venue data available
      </div>
    );
  }

  return (
    <div className="seating-map-container" style={{ 
      padding: '2rem 1rem',
      maxWidth: '1200px',
      margin: '0 auto',
      minHeight: '100vh'
    }}>
      {/* Header */}
      <div className="seating-map-header" style={{ 
        marginBottom: '2rem', 
        textAlign: 'center'
      }}>
        <h1 style={{ 
          margin: '0 0 1rem 0', 
          fontSize: '2rem',
          fontWeight: '700'
        }}>
          {venue.name}
        </h1>
        <div className="selection-info" style={{ 
          fontSize: '1rem', 
          color: '#9ca3af',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '2rem',
          flexWrap: 'wrap'
        }}>
          <span>Selected: {selectedSeats.length}/8 seats</span>
          {selectedSeats.length > 0 && (
            <span style={{ color: '#8b5cf6', fontWeight: '600' }}>
              Total: ${getTotalPrice()}
            </span>
          )}
          {selectedSeats.length > 0 && (
            <button
              onClick={clearSelections}
              style={{
                padding: '0.5rem 1rem',
                fontSize: '0.875rem',
                backgroundColor: '#374151',
                color: '#d1d5db',
                border: '1px solid #4b5563',
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#4b5563';
                e.currentTarget.style.color = '#f3f4f6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#374151';
                e.currentTarget.style.color = '#d1d5db';
              }}
            >
              Clear All
            </button>
          )}
        </div>
        <div style={{ 
          fontSize: '0.875rem', 
          color: '#6b7280', 
          marginTop: '0.5rem'
        }}
        className="mobile-instructions">
          Click seats to select • Click map then use arrow keys to navigate • Enter/Space to select
        </div>
        {wasRestoredFromStorage && (
          <div style={{
            fontSize: '0.75rem',
            color: '#10b981',
            marginTop: '0.5rem',
            padding: '0.5rem',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            borderRadius: '4px',
            border: '1px solid rgba(16, 185, 129, 0.2)'
          }}>
            ✓ Your previous selections have been restored
          </div>
        )}
      </div>

      {/* Live region for screen readers */}
      <div 
        role="status" 
        aria-live="polite" 
        aria-atomic="true"
        style={{ 
          position: 'absolute',
          left: '-10000px',
          width: '1px',
          height: '1px',
          overflow: 'hidden'
        }}
      >
        {selectedSeats.length > 0 && 
          `${selectedSeats.length} seats selected. Total price: $${getTotalPrice()}`
        }
      </div>

      {/* SVG Map */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center',
        marginBottom: '2rem'
      }}>
        <svg
          ref={mapRef}
          className="seating-map-svg"
          width={Math.min(venue.map.width, 800)}
          height={Math.min(venue.map.height, 600)}
          viewBox={`0 0 ${venue.map.width} ${venue.map.height}`}
          style={{
            border: '1px solid #4b5563',
            borderRadius: '12px',
            backgroundColor: '#1f2937',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
            outline: 'none',
            cursor: 'default'
          }}
          role="application"
          tabIndex={0}
          onClick={() => mapRef.current?.focus()}
          aria-label={`${venue.name} seating map. Use arrow keys to navigate between seats, Enter or Space to select.`}
        >
          <VirtualizedSeatingMap
            venue={venue}
            focusedSeatId={focusedSeatId}
            isSeatSelected={isSeatSelected}
            toggleSeat={toggleSeat}
            setFocusedSeatId={setFocusedSeatId}
            canSelectMore={canSelectMore}
          />
        </svg>
      </div>

      {/* Selection Details */}
      {selectedSeats.length > 0 && (
        <div className="selection-details" style={{ 
          padding: '1.5rem', 
          backgroundColor: '#1f2937', 
          borderRadius: '12px',
          border: '1px solid #4b5563',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          marginBottom: '2rem'
        }}>
          <h3 style={{ 
            margin: '0 0 1rem 0', 
            fontSize: '1.25rem',
            color: '#f3f4f6',
            fontWeight: '600'
          }}>
            Selected Seats ({selectedSeats.length}/8)
          </h3>
          <div className="selection-grid" style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '0.75rem',
            fontSize: '0.95rem',
            color: '#d1d5db'
          }}>
            {selectedSeats.map(({ seat, section, row }) => (
              <div key={seat.id} style={{ 
                padding: '0.75rem',
                backgroundColor: '#374151',
                borderRadius: '8px',
                border: '1px solid #4b5563'
              }}>
                <div style={{ fontWeight: '500', color: '#f3f4f6' }}>
                  {section.label}
                </div>
                <div style={{ fontSize: '0.875rem', color: '#9ca3af' }}>
                  Row {row.index}, Seat {seat.col}
                </div>
                <div style={{ 
                  fontSize: '0.875rem', 
                  color: '#8b5cf6',
                  fontWeight: '600',
                  marginTop: '0.25rem'
                }}>
                  ${seat.priceTier * 25 + 25}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="legend" style={{ 
        display: 'flex',
        justifyContent: 'center',
        gap: '2rem',
        flexWrap: 'wrap',
        fontSize: '0.875rem',
        padding: '1.5rem',
        backgroundColor: '#1f2937',
        borderRadius: '12px',
        border: '1px solid #4b5563'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#22c55e', flexShrink: 0 }}></div>
          <span style={{ color: '#d1d5db' }}>Available</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#8b5cf6', flexShrink: 0 }}></div>
          <span style={{ color: '#d1d5db' }}>Selected</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#f59e0b', flexShrink: 0 }}></div>
          <span style={{ color: '#d1d5db' }}>Reserved</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#ef4444', flexShrink: 0 }}></div>
          <span style={{ color: '#d1d5db' }}>Sold</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#3b82f6', flexShrink: 0 }}></div>
          <span style={{ color: '#d1d5db' }}>Held</span>
        </div>
      </div>
    </div>
  );
});
