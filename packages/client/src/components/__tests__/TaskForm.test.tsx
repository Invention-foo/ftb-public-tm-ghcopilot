import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskForm from '../TaskForm';

// Mock the auth context
const mockAuthContext = {
  isAuthenticated: true,
  token: 'fake-token',
  login: jest.fn(),
  logout: jest.fn(),
};

// Mock the auth context hook
jest.mock('../../context/AuthContext', () => ({
  useAuth: () => mockAuthContext
}));

describe('TaskForm Component', () => {
  const mockOnTaskCreated = jest.fn();

  beforeEach(() => {
    global.fetch = jest.fn();
    mockOnTaskCreated.mockClear();
  });

  it('renders form fields correctly', () => {
    render(<TaskForm onTaskCreated={mockOnTaskCreated} />);

    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/due date/i)).toBeInTheDocument();
  });

  it('submits form with correct data', async () => {
    (global.fetch as jest.Mock).mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ id: 1, title: 'New Task' }),
      })
    );

    render(<TaskForm onTaskCreated={mockOnTaskCreated} />);

    await userEvent.type(screen.getByLabelText(/title/i), 'New Task');
    await userEvent.type(screen.getByLabelText(/description/i), 'Task Description');
    await userEvent.selectOptions(screen.getByLabelText(/status/i), 'TODO');
    
    fireEvent.submit(screen.getByRole('button', { name: /create/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        'http://localhost:8000/api/tasks',
        expect.objectContaining({
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer fake-token'
          },
          body: expect.stringContaining('New Task'),
        })
      );
      expect(mockOnTaskCreated).toHaveBeenCalled();
    });
  });

  it('shows error message on failed submission', async () => {
    (global.fetch as jest.Mock).mockImplementationOnce(() =>
      Promise.reject(new Error('Failed to create task'))
    );

    render(<TaskForm onTaskCreated={mockOnTaskCreated} />);

    await userEvent.type(screen.getByLabelText(/title/i), 'New Task');
    fireEvent.submit(screen.getByRole('button', { name: /create/i }));

    await waitFor(() => {
      expect(screen.getByText(/Failed to create task/i)).toBeInTheDocument();
      expect(mockOnTaskCreated).not.toHaveBeenCalled();
    });
  });
});