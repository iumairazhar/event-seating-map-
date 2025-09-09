import '@testing-library/jest-dom'
import { vi, beforeEach } from 'vitest'

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

// Make localStorage available globally
Object.defineProperty(global, 'localStorage', {
  value: localStorageMock
});

// Mock fetch
global.fetch = vi.fn();

// Mock ResizeObserver
global.ResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}));

// Mock SVG elements
Object.defineProperty(window, 'SVGElement', {
  value: class MockSVGElement {},
});

// Mock SVG namespace
Object.defineProperty(window, 'SVG_NS', {
  value: 'http://www.w3.org/2000/svg',
});

// Mock createElementNS for SVG
const originalCreateElementNS = document.createElementNS;
document.createElementNS = function(namespaceURI, qualifiedName) {
  if (namespaceURI === 'http://www.w3.org/2000/svg') {
    return document.createElement(qualifiedName);
  }
  return originalCreateElementNS.call(this, namespaceURI, qualifiedName);
};

// Reset mocks before each test
beforeEach(() => {
  vi.clearAllMocks();
  localStorageMock.getItem.mockClear();
  localStorageMock.setItem.mockClear();
  localStorageMock.removeItem.mockClear();
  localStorageMock.clear.mockClear();
});
