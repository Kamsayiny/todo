import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import App from './App';
import { taskService } from './services/taskService';

// Mock the taskService
jest.mock('./services/taskService');
const mockTaskService = taskService as jest.Mocked<typeof taskService>;

describe('App', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the main layout with form and task list', () => {
    render(<App />);
    
    expect(screen.getByText('Add a Task')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Title')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Description')).toBeInTheDocument();
  });

  it('displays mock tasks on initial load', () => {
    render(<App />);
    
    expect(screen.getByText('Buy books')).toBeInTheDocument();
    expect(screen.getByText('Clean home')).toBeInTheDocument();
    expect(screen.getByText('Takehome assignment')).toBeInTheDocument();
    expect(screen.getByText('Play Cricket')).toBeInTheDocument();
    expect(screen.getByText('Help Saman')).toBeInTheDocument();
  });

  it('handles task creation', async () => {
    mockTaskService.createTask.mockResolvedValueOnce({
      id: 6,
      title: 'New Task',
      description: 'New Description',
      completed: false,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    });
    
    render(<App />);
    
    const titleInput = screen.getByPlaceholderText('Title');
    const descriptionInput = screen.getByPlaceholderText('Description');
    const addButton = screen.getByRole('button', { name: 'Add' });
    
    await userEvent.type(titleInput, 'New Task');
    await userEvent.type(descriptionInput, 'New Description');
    await userEvent.click(addButton);
    
    expect(mockTaskService.createTask).toHaveBeenCalledWith({
      title: 'New Task',
      description: 'New Description'
    });
  });

  it('handles task toggle', async () => {
    mockTaskService.toggleTask.mockResolvedValueOnce({
      id: 1,
      title: 'Buy books',
      description: 'Buy books for the next school year',
      completed: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    });
    
    render(<App />);
    
    const doneButtons = screen.getAllByText('Done');
    await userEvent.click(doneButtons[0]);
    
    expect(mockTaskService.toggleTask).toHaveBeenCalledWith(1);
  });

  it('handles errors gracefully', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    
    mockTaskService.createTask.mockRejectedValueOnce(new Error('Network error'));
    
    render(<App />);
    
    const titleInput = screen.getByPlaceholderText('Title');
    const addButton = screen.getByRole('button', { name: 'Add' });
    
    await userEvent.type(titleInput, 'Test Task');
    await userEvent.click(addButton);
    
    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith('Error creating task:', expect.any(Error));
    });
    
    consoleSpy.mockRestore();
  });

  it('displays all 5 mock tasks', () => {
    render(<App />);
    
    const doneButtons = screen.getAllByText('Done');
    expect(doneButtons).toHaveLength(5);
  });
});
