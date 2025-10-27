import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import TaskForm from './TaskForm';

describe('TaskForm', () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  it('renders form elements correctly', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    expect(screen.getByText('Add a Task')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Title')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Description')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
  });

  it('updates input values when typing', async () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    const titleInput = screen.getByPlaceholderText('Title');
    const descriptionInput = screen.getByPlaceholderText('Description');
    
    await userEvent.type(titleInput, 'New Task');
    await userEvent.type(descriptionInput, 'New Description');
    
    expect(titleInput).toHaveValue('New Task');
    expect(descriptionInput).toHaveValue('New Description');
  });

  it('submits form with correct data', async () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    const titleInput = screen.getByPlaceholderText('Title');
    const descriptionInput = screen.getByPlaceholderText('Description');
    const submitButton = screen.getByRole('button', { name: 'Add' });
    
    await userEvent.type(titleInput, 'Test Task');
    await userEvent.type(descriptionInput, 'Test Description');
    await userEvent.click(submitButton);
    
    expect(mockOnSubmit).toHaveBeenCalledTimes(1);
    expect(mockOnSubmit).toHaveBeenCalledWith({
      title: 'Test Task',
      description: 'Test Description'
    });
  });

  it('clears form after successful submission', async () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    const titleInput = screen.getByPlaceholderText('Title');
    const descriptionInput = screen.getByPlaceholderText('Description');
    const submitButton = screen.getByRole('button', { name: 'Add' });
    
    await userEvent.type(titleInput, 'Test Task');
    await userEvent.type(descriptionInput, 'Test Description');
    await userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(titleInput).toHaveValue('');
      expect(descriptionInput).toHaveValue('');
    });
  });

  it('does not submit when title is empty', async () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    const descriptionInput = screen.getByPlaceholderText('Description');
    const submitButton = screen.getByRole('button', { name: 'Add' });
    
    await userEvent.type(descriptionInput, 'Test Description');
    await userEvent.click(submitButton);
    
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('does not submit when title is only whitespace', async () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    const titleInput = screen.getByPlaceholderText('Title');
    const submitButton = screen.getByRole('button', { name: 'Add' });
    
    await userEvent.type(titleInput, '   ');
    await userEvent.click(submitButton);
    
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('submits with empty description', async () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    const titleInput = screen.getByPlaceholderText('Title');
    const submitButton = screen.getByRole('button', { name: 'Add' });
    
    await userEvent.type(titleInput, 'Test Task');
    await userEvent.click(submitButton);
    
    expect(mockOnSubmit).toHaveBeenCalledWith({
      title: 'Test Task',
      description: ''
    });
  });

  it('handles form submission via Enter key', async () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    const titleInput = screen.getByPlaceholderText('Title');
    
    await userEvent.type(titleInput, 'Test Task{enter}');
    
    expect(mockOnSubmit).toHaveBeenCalledWith({
      title: 'Test Task',
      description: ''
    });
  });
});