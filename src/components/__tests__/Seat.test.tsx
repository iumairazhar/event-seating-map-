import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '../../test/testUtils';
import { Seat } from '../Seat';
import { mockSeat, mockReservedSeat } from '../../test/mockData';

describe('Seat Component', () => {
  const defaultProps = {
    seat: mockSeat,
    isSelected: false,
    canSelect: true,
    onToggle: vi.fn(),
    onFocus: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders seat with correct attributes', () => {
    render(<Seat {...defaultProps} />);
    
    const seatElement = screen.getByRole('button');
    expect(seatElement).toBeInTheDocument();
    expect(seatElement).toHaveAttribute('aria-label', 'Seat A-1-01, available');
    expect(seatElement).toHaveAttribute('aria-pressed', 'false');
    expect(seatElement).toHaveAttribute('data-seat-id', 'A-1-01');
  });

  it('calls onToggle when clicked', () => {
    const onToggle = vi.fn();
    render(<Seat {...defaultProps} onToggle={onToggle} />);
    
    const seatElement = screen.getByRole('button');
    fireEvent.click(seatElement);
    
    expect(onToggle).toHaveBeenCalledWith('A-1-01');
  });

  it('calls onToggle when Enter key is pressed', () => {
    const onToggle = vi.fn();
    render(<Seat {...defaultProps} onToggle={onToggle} />);
    
    const seatElement = screen.getByRole('button');
    fireEvent.keyDown(seatElement, { key: 'Enter' });
    
    expect(onToggle).toHaveBeenCalledWith('A-1-01');
  });

  it('calls onToggle when Space key is pressed', () => {
    const onToggle = vi.fn();
    render(<Seat {...defaultProps} onToggle={onToggle} />);
    
    const seatElement = screen.getByRole('button');
    fireEvent.keyDown(seatElement, { key: ' ' });
    
    expect(onToggle).toHaveBeenCalledWith('A-1-01');
  });

  it('calls onFocus when focused', () => {
    const onFocus = vi.fn();
    render(<Seat {...defaultProps} onFocus={onFocus} />);
    
    const seatElement = screen.getByRole('button');
    fireEvent.focus(seatElement);
    
    expect(onFocus).toHaveBeenCalledWith('A-1-01');
  });

  it('shows selected state correctly', () => {
    render(<Seat {...defaultProps} isSelected={true} />);
    
    const seatElement = screen.getByRole('button');
    expect(seatElement).toHaveAttribute('aria-pressed', 'true');
    expect(seatElement).toHaveAttribute('aria-label', expect.stringContaining('selected'));
  });

  it('shows focused state correctly', () => {
    render(<Seat {...defaultProps} isFocused={true} />);
    
    const seatElement = screen.getByRole('button');
    expect(seatElement).toHaveAttribute('aria-label', expect.stringContaining('focused'));
  });

  it('does not call onToggle for non-available seats', () => {
    const onToggle = vi.fn();
    render(<Seat {...defaultProps} seat={mockReservedSeat} onToggle={onToggle} />);
    
    const seatElement = screen.getByRole('button');
    fireEvent.click(seatElement);
    
    expect(onToggle).not.toHaveBeenCalled();
  });

  it('has correct tabIndex for clickable seats', () => {
    render(<Seat {...defaultProps} />);
    
    const seatElement = screen.getByRole('button');
    expect(seatElement).toHaveAttribute('tabIndex', '0');
  });

  it('has correct tabIndex for non-clickable seats', () => {
    render(<Seat {...defaultProps} seat={mockReservedSeat} />);
    
    const seatElement = screen.getByRole('button');
    expect(seatElement).toHaveAttribute('tabIndex', '-1');
  });
});
