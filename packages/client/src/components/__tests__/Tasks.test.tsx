import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Tasks from '../Tasks';

// Create mock AuthContext
const mockAuthContext = {
  isAuthenticated: true,
  token: 'fake-token',
  login: jest.fn(),
  logout: jest.fn(),
};

// Mock the entire AuthContext module
jest.mock('../../context/AuthContext', () => ({
  useAuth: () => mockAuthContext,
  AuthProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

// Mock fetch globally
global.fetch = jest.fn();

describe('Tasks Component', () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
  });

  it('renders loading state initially', () => {
    render(
      <BrowserRouter>
        <Tasks />
      </BrowserRouter>
    );
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('displays tasks when loaded successfully', async () => {
    const mockTasks = [
      { id: 1, title: 'Task 1', status: 'TODO' },
      { id: 2, title: 'Task 2', status: 'IN_PROGRESS' },
    ];

    (global.fetch as jest.Mock).mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTasks),
      })
    );

    render(
      <BrowserRouter>
        <Tasks />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Task 1')).toBeInTheDocument();
      expect(screen.getByText('Task 2')).toBeInTheDocument();
    });
  });

  it('displays error message when fetch fails', async () => {
    (global.fetch as jest.Mock).mockImplementationOnce(() =>
      Promise.reject(new Error('Failed to fetch'))
    );

    render(
      <BrowserRouter>
        <Tasks />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Failed to fetch/i)).toBeInTheDocument();
    });
  });
});